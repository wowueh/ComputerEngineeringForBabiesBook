export type BookStatus = 'available' | 'coming-soon';

export interface BookManifest {
  slug: string;
  title: string;
  author: string;
  year: number;
  status: BookStatus;
  badgeText: string;
  pageCountLabel: string;
  summaryVi: string;
  topics: string[];
  coverAccent: string;
  coverVariant: 'ce-babies' | 'ce-big-babies' | 'adders-lab';
}
