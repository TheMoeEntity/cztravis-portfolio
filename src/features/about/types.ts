export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqListProps {
  items: readonly FaqItem[];
}

export interface AboutListsProps {
  tools: readonly string[];
  services: readonly string[];
}
