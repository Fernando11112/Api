import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';
import { LibraryApiService } from './core/library-api.service';
import { Author, Book, Loan } from './core/models';

type Section = 'dashboard' | 'books' | 'authors' | 'loans';
type FormMode = 'book' | 'author' | 'loan' | null;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly api = inject(LibraryApiService);
  section: Section = 'dashboard';
  books: Book[] = [];
  authors: Author[] = [];
  loans: Loan[] = [];
  loading = false;
  saving = false;
  error = '';
  notice = '';
  search = '';
  modal: FormMode = null;
  editingId: string | null = null;

  bookForm = { title: '', isbn: '', authorId: '', year: new Date().getFullYear(), available: true };
  authorForm = { name: '', nationality: '', birthYear: new Date().getFullYear() };
  loanForm = { bookId: '', userName: '', loanDate: new Date().toISOString().slice(0, 10) };

  ngOnInit(): void { this.refresh(); }

  refresh(): void {
    this.loading = true;
    this.error = '';
    forkJoin({ books: this.api.getBooks(), authors: this.api.getAuthors(), loans: this.api.getLoans() })
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (data) => { this.books = data.books; this.authors = data.authors; this.loans = data.loans; },
        error: (err) => this.showError(err),
      });
  }

  navigate(section: Section): void { this.section = section; this.search = ''; this.notice = ''; }
  get availableBooks(): Book[] { return this.books.filter(book => book.available); }
  get activeLoans(): Loan[] { return this.loans.filter(loan => !loan.returned); }
  get filteredBooks(): Book[] {
    const term = this.search.trim().toLocaleLowerCase();
    return this.books.filter(book => `${book.title} ${book.isbn} ${this.authorName(book.authorId)}`.toLocaleLowerCase().includes(term));
  }
  get filteredAuthors(): Author[] {
    const term = this.search.trim().toLocaleLowerCase();
    return this.authors.filter(author => `${author.name} ${author.nationality}`.toLocaleLowerCase().includes(term));
  }
  get filteredLoans(): Loan[] {
    const term = this.search.trim().toLocaleLowerCase();
    return this.loans.filter(loan => `${loan.userName} ${this.bookTitle(loan.bookId)}`.toLocaleLowerCase().includes(term));
  }
  authorName(id: string): string { return this.authors.find(author => author._id === id)?.name ?? 'Autor no encontrado'; }
  bookTitle(id: string): string { return this.books.find(book => book._id === id)?.title ?? 'Libro no encontrado'; }
  authorBookCount(id: string): number { return this.books.filter(book => book.authorId === id).length; }

  openBook(book?: Book): void {
    this.modal = 'book'; this.editingId = book?._id ?? null;
    this.bookForm = book
      ? { title: book.title, isbn: book.isbn, authorId: book.authorId, year: book.year ?? new Date().getFullYear(), available: book.available }
      : { title: '', isbn: '', authorId: this.authors[0]?._id ?? '', year: new Date().getFullYear(), available: true };
  }
  openAuthor(author?: Author): void {
    this.modal = 'author'; this.editingId = author?._id ?? null;
    this.authorForm = author
      ? { name: author.name, nationality: author.nationality, birthYear: author.birthYear ?? new Date().getFullYear() }
      : { name: '', nationality: '', birthYear: new Date().getFullYear() };
  }
  openLoan(): void {
    this.modal = 'loan'; this.editingId = null;
    this.loanForm = { bookId: this.availableBooks[0]?._id ?? '', userName: '', loanDate: new Date().toISOString().slice(0, 10) };
  }
  closeModal(): void { this.modal = null; this.editingId = null; }

  saveBook(): void {
    if (!this.bookForm.title.trim() || !this.bookForm.isbn.trim() || !this.bookForm.authorId) return;
    this.saving = true;
    const wasEditing = !!this.editingId;
    const request = this.editingId
      ? this.api.updateBook(this.editingId, { ...this.bookForm })
      : this.api.createBook({ ...this.bookForm });
    request.pipe(finalize(() => this.saving = false)).subscribe({
      next: () => { this.closeModal(); this.refresh(); this.flash(wasEditing ? 'Libro actualizado.' : 'Libro agregado a la colección.'); },
      error: err => this.showError(err),
    });
  }
  saveAuthor(): void {
    if (!this.authorForm.name.trim() || !this.authorForm.nationality.trim()) return;
    this.saving = true;
    const request = this.editingId
      ? this.api.updateAuthor(this.editingId, { ...this.authorForm })
      : this.api.createAuthor({ ...this.authorForm });
    request.pipe(finalize(() => this.saving = false)).subscribe({
      next: () => { this.closeModal(); this.refresh(); this.flash('Autor guardado correctamente.'); },
      error: err => this.showError(err),
    });
  }
  saveLoan(): void {
    if (!this.loanForm.bookId || !this.loanForm.userName.trim() || !this.loanForm.loanDate) return;
    this.saving = true;
    this.api.createLoan({ ...this.loanForm }).pipe(finalize(() => this.saving = false)).subscribe({
      next: () => { this.closeModal(); this.refresh(); this.flash('Préstamo registrado.'); },
      error: err => this.showError(err),
    });
  }
  removeBook(book: Book): void {
    if (!confirm(`¿Eliminar el libro “${book.title}”?`)) return;
    this.api.deleteBook(book._id).subscribe({ next: () => { this.refresh(); this.flash('Libro eliminado.'); }, error: err => this.showError(err) });
  }
  removeAuthor(author: Author): void {
    if (!confirm(`¿Eliminar al autor “${author.name}”?`)) return;
    this.api.deleteAuthor(author._id).subscribe({ next: () => { this.refresh(); this.flash('Autor eliminado.'); }, error: err => this.showError(err) });
  }
  returnLoan(loan: Loan): void {
    if (!confirm(`¿Registrar la devolución de “${this.bookTitle(loan.bookId)}”?`)) return;
    this.api.returnLoan(loan._id).subscribe({ next: () => { this.refresh(); this.flash('Devolución registrada.'); }, error: err => this.showError(err) });
  }
  removeLoan(loan: Loan): void {
    if (!confirm('¿Eliminar este registro de préstamo?')) return;
    this.api.deleteLoan(loan._id).subscribe({ next: () => { this.refresh(); this.flash('Préstamo eliminado.'); }, error: err => this.showError(err) });
  }
  private flash(message: string): void { this.notice = message; setTimeout(() => this.notice = '', 3500); }
  private showError(err: any): void {
    this.error = err?.error?.message || err?.error?.error || err?.message || 'No fue posible conectar con la API. Verifica que el backend esté activo.';
    setTimeout(() => this.error = '', 6500);
  }
}
