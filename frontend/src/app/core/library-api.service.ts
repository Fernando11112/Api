import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Author, AuthorPayload, Book, BookPayload, Loan, LoanPayload } from './models';

@Injectable({ providedIn: 'root' })
export class LibraryApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiUrl;

  getBooks(): Observable<Book[]> { return this.http.get<Book[]>(`${this.base}/books`); }
  createBook(data: BookPayload): Observable<Book> { return this.http.post<Book>(`${this.base}/books`, data); }
  updateBook(id: string, data: Partial<BookPayload>): Observable<Book> { return this.http.put<Book>(`${this.base}/books/${id}`, data); }
  deleteBook(id: string): Observable<void> { return this.http.delete<void>(`${this.base}/books/${id}`); }

  getAuthors(): Observable<Author[]> { return this.http.get<Author[]>(`${this.base}/authors`); }
  createAuthor(data: AuthorPayload): Observable<Author> { return this.http.post<Author>(`${this.base}/authors`, data); }
  updateAuthor(id: string, data: Partial<AuthorPayload>): Observable<Author> { return this.http.put<Author>(`${this.base}/authors/${id}`, data); }
  deleteAuthor(id: string): Observable<void> { return this.http.delete<void>(`${this.base}/authors/${id}`); }

  getLoans(): Observable<Loan[]> { return this.http.get<Loan[]>(`${this.base}/loans`); }
  createLoan(data: LoanPayload): Observable<Loan> { return this.http.post<Loan>(`${this.base}/loans`, data); }
  returnLoan(id: string): Observable<Loan> { return this.http.put<Loan>(`${this.base}/loans/${id}`, { returned: true }); }
  deleteLoan(id: string): Observable<void> { return this.http.delete<void>(`${this.base}/loans/${id}`); }
}
