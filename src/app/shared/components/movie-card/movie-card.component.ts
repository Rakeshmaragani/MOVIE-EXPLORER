import { Component, Input, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Movie } from '../../../core/interfaces/movie.interface';
import { TmdbService } from '../../../core/services/tmdb.service';
import { FavoritesService } from '../../../core/services/favorites.service';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="movie-card card">
      <div class="movie-poster">
        <img
          [src]="tmdbService.getImageUrl(movie.poster_path, 'w342')"
          [alt]="movie.title + ' poster'"
          class="poster-image"
          loading="lazy"
          (error)="onImageError($event)"
        >
        <div class="movie-overlay">
          <button
            type="button"
            class="favorite-btn"
            (click)="toggleFavorite($event)"
            [class.is-favorite]="favoritesService.isFavorite(movie.id)"
            [attr.aria-label]="(favoritesService.isFavorite(movie.id) ? 'Remove from' : 'Add to') + ' favorites'"
          >
            {{ favoritesService.isFavorite(movie.id) ? '❤️' : '🤍' }}
          </button>
          <a
            [routerLink]="['/movies', movie.id]"
            class="view-details-btn btn btn-primary"
            [attr.aria-label]="'View details for ' + movie.title"
          >
            View Details
          </a>
        </div>
      </div>
      
      <div class="movie-info">
        <h3 class="movie-title">
          <a [routerLink]="['/movies', movie.id]" class="title-link">
            {{ movie.title }}
          </a>
        </h3>
        
        <div class="movie-meta">
          <span class="release-year" *ngIf="movie.release_date">
            {{ getYear(movie.release_date) }}
          </span>
          <div class="rating" *ngIf="movie.vote_average > 0">
            <span class="rating-star">⭐</span>
            <span class="rating-value">{{ movie.vote_average | number:'1.1-1' }}</span>
          </div>
        </div>
        
        <p class="movie-overview" *ngIf="movie.overview">
          {{ movie.overview | slice:0:120 }}{{ movie.overview.length > 120 ? '...' : '' }}
        </p>
      </div>
    </div>
  `,
  styles: [`
    .movie-card {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      transition: var(--transition);
      border-radius: var(--border-radius);
      background: var(--surface-color);
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(229, 9, 20, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%);
        opacity: 0;
        transition: var(--transition);
        z-index: 1;
        pointer-events: none;
      }

      &:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: var(--shadow-hover);
        
        &::before {
          opacity: 1;
        }
      }
    }

    .movie-poster {
      position: relative;
      aspect-ratio: 2/3;
      overflow: hidden;
      background: var(--border-color);
    }

    .poster-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: var(--transition);
    }

    .movie-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      opacity: 0;
      transition: var(--transition);
    }

    .movie-card:hover .movie-overlay {
      opacity: 1;
    }

    .favorite-btn {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 50%;
      width: 2.5rem;
      height: 2.5rem;
      font-size: 1.25rem;
      cursor: pointer;
      transition: var(--transition);
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        background: white;
        transform: scale(1.1);
      }

      &.is-favorite {
        background: rgba(255, 255, 255, 1);
      }
    }

    .view-details-btn {
      font-size: 0.875rem;
      padding: 0.5rem 1rem;
    }

    .movie-info {
      padding: 1rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .movie-title {
      font-size: 1.125rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      line-height: 1.3;
    }

    .title-link {
      color: var(--text-primary);
      text-decoration: none;
      transition: var(--transition);

      &:hover {
        color: var(--primary-color);
      }
    }

    .movie-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
      font-size: 0.875rem;
      color: var(--text-secondary);
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
      color: #000;
      padding: 0.25rem 0.75rem;
      border-radius: 1rem;
      font-weight: 600;
      box-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
      position: relative;
      z-index: 2;
    }

    .rating-star {
      font-size: 0.75rem;
    }

    .movie-overview {
      font-size: 0.875rem;
      line-height: 1.5;
      color: var(--text-secondary);
      margin-top: auto;
    }

    @media (max-width: 480px) {
      .movie-overlay {
        opacity: 1;
        background: rgba(0, 0, 0, 0.5);
      }

      .view-details-btn {
        font-size: 0.75rem;
        padding: 0.375rem 0.75rem;
      }
    }
  `]
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;

  tmdbService = inject(TmdbService);
  favoritesService = inject(FavoritesService);

  getYear(dateString: string): string {
    return new Date(dateString).getFullYear().toString();
  }

  toggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.movie);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/no-image.jpg';
  }
}