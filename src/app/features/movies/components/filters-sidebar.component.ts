import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmdbService } from '../../../core/services/tmdb.service';
import { Genre, MovieFilters } from '../../../core/interfaces/movie.interface';

@Component({
  selector: 'app-filters-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="filters-sidebar" [class.collapsed]="isCollapsed">
      <div class="filters-header">
        <h3>Filters</h3>
        <button
          type="button"
          class="toggle-btn"
          (click)="toggleCollapsed()"
          [attr.aria-label]="isCollapsed ? 'Expand filters' : 'Collapse filters'"
        >
          {{ isCollapsed ? '▶' : '◀' }}
        </button>
      </div>

      <div class="filters-content" [class.hidden]="isCollapsed">
        <!-- Genre Filter -->
        <div class="filter-group">
          <label class="filter-label">Genres</label>
          <div class="genre-list">
            <label 
              *ngFor="let genre of genres; trackBy: trackByGenre" 
              class="checkbox-label"
            >
              <input
                type="checkbox"
                [value]="genre.id"
                [checked]="isGenreSelected(genre.id)"
                (change)="onGenreChange(genre.id, $event)"
              >
              <span>{{ genre.name }}</span>
            </label>
          </div>
        </div>

        <!-- Rating Filter -->
        <div class="filter-group">
          <label class="filter-label" for="min-rating">
            Minimum Rating: {{ filters.minRating || 0 }}
          </label>
          <input
            id="min-rating"
            type="range"
            min="0"
            max="10"
            step="0.5"
            [value]="filters.minRating || 0"
            (input)="onRatingChange($event)"
            class="rating-slider"
          >
        </div>

        <!-- Year Filter -->
        <div class="filter-group">
          <label class="filter-label" for="year-select">Release Year</label>
          <select
            id="year-select"
            [value]="filters.year || ''"
            (change)="onYearChange($event)"
            class="year-select"
          >
            <option value="">All Years</option>
            <option *ngFor="let year of years" [value]="year">{{ year }}</option>
          </select>
        </div>

        <!-- Sort Filter -->
        <div class="filter-group">
          <label class="filter-label" for="sort-select">Sort By</label>
          <select
            id="sort-select"
            [value]="filters.sortBy || 'popularity.desc'"
            (change)="onSortChange($event)"
            class="sort-select"
          >
            <option value="popularity.desc">Popularity (High to Low)</option>
            <option value="popularity.asc">Popularity (Low to High)</option>
            <option value="release_date.desc">Release Date (Newest)</option>
            <option value="release_date.asc">Release Date (Oldest)</option>
            <option value="vote_average.desc">Rating (High to Low)</option>
            <option value="vote_average.asc">Rating (Low to High)</option>
          </select>
        </div>

        <!-- Clear Filters -->
        <div class="filter-actions">
          <button
            type="button"
            class="btn btn-secondary clear-btn"
            (click)="clearFilters()"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .filters-sidebar {
      background: var(--gradient-surface);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      padding: 1.5rem;
      height: fit-content;
      position: sticky;
      top: 100px;
      transition: var(--transition);
      box-shadow: var(--shadow);
      backdrop-filter: blur(10px);
    }

    .filters-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .filters-header h3 {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 600;
    }

    .toggle-btn {
      background: none;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      padding: 0.25rem 0.5rem;
      cursor: pointer;
      font-size: 0.875rem;
      color: var(--text-primary);
      transition: var(--transition);

      &:hover {
        background: var(--border-color);
      }
    }

    .filters-content {
      transition: var(--transition);

      &.hidden {
        display: none;
      }
    }

    .filter-group {
      margin-bottom: 1.5rem;
    }

    .filter-label {
      display: block;
      font-weight: 500;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .genre-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      max-height: 200px;
      overflow-y: auto;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      font-size: 0.875rem;
      color: var(--text-secondary);

      input[type="checkbox"] {
        margin: 0;
      }

      &:hover {
        color: var(--text-primary);
      }
    }

    .rating-slider {
      width: 100%;
      margin: 0.5rem 0;
    }

    .year-select,
    .sort-select {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
      background: var(--background-color);
      color: var(--text-primary);
      font-size: 0.875rem;

      &:focus {
        outline: none;
        border-color: var(--primary-color);
      }
    }

    .filter-actions {
      margin-top: 1rem;
    }

    .clear-btn {
      width: 100%;
      font-size: 0.875rem;
      background: var(--gradient-accent);
      border: none;
      color: white;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-hover);
      }
    }

    .collapsed {
      .toggle-btn {
        margin-left: auto;
      }
    }

    @media (max-width: 768px) {
      .filters-sidebar {
        position: static;
        margin-bottom: 1rem;
      }

      .collapsed {
        .filters-header {
          margin-bottom: 0;
        }
      }
    }
  `]
})
export class FiltersSidebarComponent implements OnInit {
  tmdbService = inject(TmdbService);
  
  genres: Genre[] = [];
  years: number[] = [];
  filters: MovieFilters = {};
  isCollapsed = false;

  ngOnInit() {
    this.loadGenres();
    this.generateYears();
    this.filters = this.tmdbService.getCurrentFilters();
  }

  private loadGenres() {
    this.tmdbService.getGenres().subscribe({
      next: (response) => {
        this.genres = response.genres;
      },
      error: (error) => {
        console.error('Error loading genres:', error);
      }
    });
  }

  private generateYears() {
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 1900; year--) {
      this.years.push(year);
    }
  }

  toggleCollapsed() {
    this.isCollapsed = !this.isCollapsed;
  }

  isGenreSelected(genreId: number): boolean {
    return this.filters.genres?.includes(genreId) || false;
  }

  onGenreChange(genreId: number, event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const currentGenres = this.filters.genres || [];
    
    let newGenres: number[];
    if (checkbox.checked) {
      newGenres = [...currentGenres, genreId];
    } else {
      newGenres = currentGenres.filter(id => id !== genreId);
    }
    
    this.filters = { ...this.filters, genres: newGenres };
    this.tmdbService.updateFilters({ genres: newGenres });
  }

  onRatingChange(event: Event) {
    const slider = event.target as HTMLInputElement;
    const minRating = parseFloat(slider.value);
    this.filters = { ...this.filters, minRating };
    this.tmdbService.updateFilters({ minRating });
  }

  onYearChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const year = select.value ? parseInt(select.value) : undefined;
    this.filters = { ...this.filters, year };
    this.tmdbService.updateFilters({ year });
  }

  onSortChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const sortBy = select.value as MovieFilters['sortBy'];
    this.filters = { ...this.filters, sortBy };
    this.tmdbService.updateFilters({ sortBy });
  }

  clearFilters() {
    this.filters = {};
    this.tmdbService.resetFilters();
  }

  trackByGenre(index: number, genre: Genre): number {
    return genre.id;
  }
}