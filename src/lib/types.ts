export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isLoading?: boolean;
  source?: string | null;
  faqId?: string | null;
  isFallback?: boolean;
};

export type FaqItem = {
  id: string;
  category: 'notices' | 'scholarships' | 'deadlines' | 'eligibility' | 'documents';
  tags: string[];
  translations: {
    language: string;
    question: string;
    answer: string;
  }[];
};
