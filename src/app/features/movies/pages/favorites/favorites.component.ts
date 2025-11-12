import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { MovieCardComponent } from '../../../../shared/components/movie-card/movie-card.component';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule, MovieCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="favorites-page">
      <div class="container">
        <div class="page-header">
          <h1>My Favorites</h1>
          <p class="page-description">
            Your personal collection of favorite movies.
          </p>
        </div>

        <div *ngIf="favoritesService.favorites().length > 0; else noFavoritesTemplate" class="favorites-content">
          <div class="favorites-stats">
            <p>{{ favoritesService.favorites().length }} favorite{{ favoritesService.favorites().length === 1 ? '' : 's' }}</p>
            <button
              type="button"
              class="btn btn-secondary clear-all-btn"
              (click)="clearAllFavorites()"
              [disabled]="favoritesService.favorites().length === 0"
            >
              Clear All
            </button>
          </div>

          <div class="movies-grid">
            <app-movie-card
              *ngFor="let movie of favoritesService.favorites(); trackBy: trackByMovie"
              [movie]="movie"
            ></app-movie-card>
          </div>
        </div>

        <ng-template #noFavoritesTemplate>
          <div class="no-favorites">
            <div class="no-favorites-icon">💔</div>
            <h3>No favorites yet</h3>
            <p>Start exploring movies and add them to your favorites by clicking the heart icon.</p>
            <a routerLink="/movies" class="btn btn-primary">
              Discover Movies
            </a>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .favorites-page {
      padding: 2rem 0;
      min-height: calc(100vh - 200px);
    }

    .page-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .page-header h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .page-description {
      font-size: 1.125rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }

    .favorites-stats {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2rem;
      padding: 1rem;
      background: var(--surface-color);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius);
    }

    .favorites-stats p {
      margin: 0;
      font-weight: 500;
      color: var(--text-primary);
    }

    .clear-all-btn {
      font-size: 0.875rem;
    }

    .movies-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }

    .no-favorites {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      text-align: center;
    }

    .no-favorites-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .no-favorites h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .no-favorites p {
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
      max-width: 400px;
    }

    @media (max-width: 768px) {
      .favorites-page {
        padding: 1rem 0;
      }

      .page-header h1 {
        font-size: 2rem;
      }

      .favorites-stats {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .movies-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 1rem;
      }
    }

    @media (max-width: 480px) {
      .movies-grid {
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 0.75rem;
      }
    }
  `]
})
export class FavoritesComponent {
  favoritesService = inject(FavoritesService);

  clearAllFavorites(): void {
    if (confirm('Are you sure you want to remove all favorites?')) {
      this.favoritesService.clearFavorites();
    }
  }

  trackByMovie(index: number, movie: any): number {
    return movie.id;
  }
}