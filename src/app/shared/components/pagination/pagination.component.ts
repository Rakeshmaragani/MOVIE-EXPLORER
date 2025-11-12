import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="pagination" *ngIf="totalPages > 1" aria-label="Pagination">
      <button
        type="button"
        class="pagination-btn"
        [disabled]="currentPage <= 1"
        (click)="onPageChange(currentPage - 1)"
        aria-label="Previous page"
      >
        ‹ Previous
      </button>

      <div class="pagination-pages">
        <button
          type="button"
          *ngFor="let page of getVisiblePages(); trackBy: trackByPage"
          class="pagination-btn page-btn"
          [class.active]="page === currentPage"
          [disabled]="page === '...'"
          (click)="page !== '...' && onPageChange(+page)"
          [attr.aria-label]="page === '...' ? null : 'Go to page ' + page"
          [attr.aria-current]="page === currentPage ? 'page' : null"
        >
          {{ page }}
        </button>
      </div>

      <button
        type="button"
        class="pagination-btn"
        [disabled]="currentPage >= totalPages"
        (click)="onPageChange(currentPage + 1)"
        aria-label="Next page"
      >
        Next ›
      </button>
    </nav>
  `,
  styles: [`
    .pagination {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin: 2rem 0;
      flex-wrap: wrap;
    }

    .pagination-btn {
      background: var(--surface-color);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      padding: 0.5rem 1rem;
      border-radius: var(--border-radius);
      cursor: pointer;
      transition: var(--transition);
      font-size: 0.875rem;
      min-height: 44px;
      min-width: 44px;

      &:hover:not(:disabled) {
        background: var(--primary-color);
        color: white;
        border-color: var(--primary-color);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      &.active {
        background: var(--primary-color);
        color: white;
        border-color: var(--primary-color);
      }
    }

    .pagination-pages {
      display: flex;
      gap: 0.25rem;
    }

    .page-btn {
      min-width: 44px;
      padding: 0.5rem;
    }

    @media (max-width: 480px) {
      .pagination {
        gap: 0.25rem;
      }

      .pagination-btn {
        padding: 0.375rem 0.75rem;
        font-size: 0.75rem;
        min-width: 36px;
        min-height: 36px;
      }

      .page-btn {
        min-width: 36px;
        padding: 0.375rem;
      }
    }
  `]
})
export class PaginationComponent {
  @Input({ required: true }) currentPage!: number;
  @Input({ required: true }) totalPages!: number;
  @Output() pageChange = new EventEmitter<number>();

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.pageChange.emit(page);
    }
  }

  getVisiblePages(): (number | string)[] {
    const pages: (number | string)[] = [];
    const maxVisible = 7;
    
    if (this.totalPages <= maxVisible) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (this.currentPage > 4) {
        pages.push('...');
      }
      
      const start = Math.max(2, this.currentPage - 1);
      const end = Math.min(this.totalPages - 1, this.currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (this.currentPage < this.totalPages - 3) {
        pages.push('...');
      }
      
      pages.push(this.totalPages);
    }
    
    return pages;
  }

  trackByPage(index: number, page: number | string): number | string {
    return page;
  }
}