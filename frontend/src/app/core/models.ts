export interface Author {
  _id: string;
  name: string;
  nationality: string;
  birthYear?: number;
}
export interface Book {
  _id: string;
  title: string;
  isbn: string;
  authorId: string;
  year?: number;
  available: boolean;
}
export interface Loan {
  _id: string;
  bookId: string;
  userName: string;
  loanDate: string;
  returnDate?: string;
  returned: boolean;
}
export type AuthorPayload = Omit<Author, '_id'>;
export type BookPayload = Omit<Book, '_id'>;
export interface LoanPayload { bookId: string; userName: string; loanDate: string; }
