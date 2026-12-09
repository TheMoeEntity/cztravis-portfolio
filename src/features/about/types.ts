export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqListProps {
  items: readonly FaqItem[];
}
