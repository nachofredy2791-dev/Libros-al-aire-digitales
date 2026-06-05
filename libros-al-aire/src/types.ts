export interface Review {
  id: string;
  username: string;
  initials: string;
  verified: boolean;
  rating: number;
  text: string;
  role: string;
}

export interface BookFormatInfo {
  type: 'PDF' | 'EPUB' | 'Audiolibro';
  description: string;
  price: number;
}

export interface Chapter {
  title: string;
  pages: string[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  rating: number;
  reviewCount: number;
  language: string;
  genre: string;
  formats: BookFormatInfo[];
  synopsis: string;
  editorial: string;
  publishedDate: string;
  pages: number;
  isbn: string;
  reviews: Review[];
  chapters: Chapter[];
  isPurchased?: boolean;
  readingProgress?: number; // percentage
  readingPage?: number;
  readingChapterIndex?: number;
  pdfUrl?: string;
  epubUrl?: string;
  googleDriveUrl?: string;
  oneDriveUrl?: string;
}

export interface CartItem {
  id: string; // unique cart identifier (bookId + format)
  bookId: string;
  book: Book;
  format: 'PDF' | 'EPUB' | 'Audiolibro' | 'PDF + EPUB';
  quantity: number;
  price: number;
}
