export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;      // stored as HTML
  author: string;
  coverImage: string;   // URL or empty string
  tags: string[];
  published: boolean;
  createdAt: string;    // ISO date string
  updatedAt: string;
}
