// Books are listed only from details the Foundation supplies. Never invent a title, author or link.
// To publish: add one record per book below; the page, its links and its structured data follow.
export interface Book {
  title: string;
  author: string;
  url: string; // Where the book can be read or obtained.
  year?: number;
  publisher?: string;
  summary?: string;
}
export const books: Book[] = [];
