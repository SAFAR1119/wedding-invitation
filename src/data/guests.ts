
export interface WeddingGuest {
  token: string;
  name: string;
  salutation: string;
}

export const guests: Record<string, WeddingGuest> = {
  "demo-safar": {
    token: "demo-safar",
    name: "সাফার ও ভাবী",
    salutation: "প্রিয়",
  },

  "demo-friends": {
    token: "demo-friends",
    name: "প্রিয় বন্ধুরা",
    salutation: "",
  },

  "demo-family": {
    token: "demo-family",
    name: "সম্মানিত পরিবার",
    salutation: "",
  },
};
