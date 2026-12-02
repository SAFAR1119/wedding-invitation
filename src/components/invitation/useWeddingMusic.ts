"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WeddingMusic } from "./weddingMusic";

interface Options {
  /** Gaye Holud song, plays at the top of the invitation. */
  holudSrc: string;
  /** Biye song, fades in as the guest scrolls down. */
  biyeSrc: string;
  /** Only guests invited to the Holud hear the Holud song. */
  includeHolud: boolean;
  volume?: number;
}

/** Holud → Biye crossfade happens between 25% and 75% of the page scroll. */
const FADE_START = 0.25;
const FADE_END = 0.75;

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}

function biyeShare(progress: number) {
  const x = Math.min(1, Math.max(0, (progress - FADE_START) / (FADE_END - FADE_START)));
  return x * x * (3 - 2 * x); // smoothstep
}

async function exists(src: string) {
  try {
    const res = await fetch(src, { method: "HEAD", cache: "no-store" });
    return res.ok && (res.headers.get("content-type") ?? "").startsWith("audio");
  } catch {
    return false;
  }
}

/**
 * Background music for the invitation.
 *
 * - With song files in /public/music: the Holud song plays first and
 *   crossfades into the Biye song as the guest scrolls.
 * - With only one file: that song plays on its own.
 * - With no files: the built-in calm wedding tune (Web Audio) plays.
 *
 * Volumes go through Web Audio gain nodes, because iPhones ignore
 * HTMLAudioElement.volume.
 */
export function useWeddingMusic({ holudSrc, biyeSrc, includeHolud, volume = 0.8 }: Options) {
  const holudRef = useRef<HTMLAudioElement>(null);
  const biyeRef = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState({ holud: false, biye: false });
  const [on, setOn] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const gainsRef = useRef<{ holud?: GainNode; biye?: GainNode }>({});
  const modeRef = useRef<"files" | "synth" | null>(null);
  const synthRef = useRef<WeddingMusic | null>(null);

  // Find out which song files have been added.
  useEffect(() => {
    let cancelled = false;
    void Promise.all([includeHolud ? exists(holudSrc) : false, exists(biyeSrc)]).then(([holud, biye]) => {
      if (!cancelled) setAvailable({ holud, biye });
    });
    return () => {
      cancelled = true;
    };
  }, [holudSrc, biyeSrc, includeHolud]);

  const applyMix = useCallback(
    (instant = false) => {
      const ctx = ctxRef.current;
      const { holud, biye } = gainsRef.current;
      if (!ctx) return;
      // One song only: it plays at full volume all the way down.
      const share = holud && biye ? biyeShare(scrollProgress()) : biye ? 1 : 0;
      const tc = instant ? 0.01 : 0.25;
      holud?.gain.setTargetAtTime(volume * (1 - share), ctx.currentTime, tc);
      biye?.gain.setTargetAtTime(volume * share, ctx.currentTime, tc);
    },
    [volume]
  );

  // Crossfade while scrolling.
  useEffect(() => {
    if (!on || modeRef.current !== "files") return;
    const onScroll = () => applyMix();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [on, applyMix]);

  // Pause songs while the tab is hidden.
  useEffect(() => {
    if (!on || modeRef.current !== "files") return;
    const onVisibility = () => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      if (document.hidden) void ctx.suspend();
      else void ctx.resume();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [on]);

  useEffect(
    () => () => {
      synthRef.current?.dispose();
      void ctxRef.current?.close();
    },
    []
  );

  const startSynth = useCallback(() => {
    try {
      synthRef.current ??= new WeddingMusic();
      synthRef.current.start(0.5);
      modeRef.current = "synth";
      setOn(true);
    } catch {
      setOn(false); // no Web Audio: stay silent
    }
  }, []);

  /** Call from a tap/click: mobile browsers only allow sound started by the guest. */
  const start = useCallback(() => {
    const useHolud = includeHolud && available.holud ? holudRef.current : null;
    const useBiye = available.biye ? biyeRef.current : null;

    if (!useHolud && !useBiye) {
      startSynth();
      return;
    }

    try {
      if (!ctxRef.current) {
        const Ctx =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new Ctx();
        ctxRef.current = ctx;
        const connect = (el: HTMLAudioElement) => {
          const gain = ctx.createGain();
          gain.gain.value = 0;
          ctx.createMediaElementSource(el).connect(gain).connect(ctx.destination);
          return gain;
        };
        gainsRef.current = {
          holud: useHolud ? connect(useHolud) : undefined,
          biye: useBiye ? connect(useBiye) : undefined,
        };
      }
      void ctxRef.current.resume();
      modeRef.current = "files";
      applyMix(true);

      const plays = [useHolud, useBiye].filter((el): el is HTMLAudioElement => !!el).map((el) => el.play());
      setOn(true);
      Promise.all(plays).catch(() => {
        useHolud?.pause();
        useBiye?.pause();
        startSynth();
      });
    } catch {
      startSynth();
    }
  }, [available, includeHolud, applyMix, startSynth]);

  const stop = useCallback(() => {
    holudRef.current?.pause();
    biyeRef.current?.pause();
    synthRef.current?.stop();
    setOn(false);
  }, []);

  const toggle = useCallback(() => (on ? stop() : start()), [on, start, stop]);

  return { holudRef, biyeRef, on, start, toggle };
}
