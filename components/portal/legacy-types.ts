export type LegacyTopic = { id: string; label: string; region?: true };

export type LegacyItem = {
  id: string;
  title: string;
  topics: string[];
} & (
  | { kind: "video" }
  | {
      kind: "guide";
      summary: string;
      sections: { title: string; text: string }[];
      links?: { label: string; href: string }[];
    }
);
