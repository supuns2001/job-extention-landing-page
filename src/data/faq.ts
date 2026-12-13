export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    question: 'Is it really free?',
    answer: 'Yes, 100% free. There are no paid tiers, subscriptions, or account upgrades.',
  },
  {
    question: 'Does it work on Brave or Microsoft Edge?',
    answer:
      'Yes, all Chromium-based browsers are supported, including Google Chrome, Brave, and Microsoft Edge.',
  },
  {
    question: 'Do I need to create an account?',
    answer:
      'No. There is no email, password, or sign-up required, and all data stays locally in your browser.',
  },
  {
    question: 'Does it use a lot of battery or RAM?',
    answer:
      'No, minimal resources in the background. The extension is under 150KB and checks sites every 15 minutes.',
  },
];
