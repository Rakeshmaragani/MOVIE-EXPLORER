import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, combineLatest, switchMap, catchError, of, forkJoin } from 'rxjs';
import { TmdbService } from '../../../../core/services/tmdb.service';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { MovieDetails, Credits, Video, Movie } from '../../../../core/interfaces/movie.interface';
import { MovieCardComponent } from '../../../../shared/components/movie-card/movie-card.component';
import { TrailerModalComponent } from '../../components/trailer-modal.component';

interface MovieDetailsData {
  details: MovieDetails;
  credits: Credits;
  videos: Video[];
  similar: Movie[];
}

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, RouterModule, MovieCardComponent, TrailerModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="movie-details-page" *ngIf="movieData$ | async as data; else loadingTemplate">
      <!-- Hero Section -->
      <div class="hero-section" [style.background-image]="'url(' + tmdbService.getImageUrl(data.details.backdrop_path, 'w1280') + ')'">
        <div class="hero-overlay">
          <div class="container">
            <div class="hero-content">
              <div class="movie-poster">
                <img
                  [src]="tmdbService.getImageUrl(data.details.poster_path, 'w500')"
                  [alt]="data.details.title + ' poster'"
                  class="poster-image"
                  (error)="onImageError($event)"
                >
              </div>
              
              <div class="movie-info">
                <h1 class="movie-title">{{ data.details.title }}</h1>
                
                <div class="movie-tagline" *ngIf="data.details.tagline">
                  <em>"{{ data.details.tagline }}"</em>
                </div>
                
                <div class="movie-meta">
                  <span class="release-date" *ngIf="data.details.release_date">
                    {{ formatDate(data.details.release_date) }}
                  </span>
                  <span class="runtime" *ngIf="data.details.runtime">
                    {{ formatRuntime(data.details.runtime) }}
                  </span>
                  <div class="rating" *ngIf="data.details.vote_average > 0">
                    <span class="rating-star">⭐</span>
                    <span class="rating-value">{{ data.details.vote_average | number:'1.1-1' }}</span>
                    <span class="rating-count">({{ data.details.vote_count | number }})</span>
                  </div>
                </div>
                
                <div class="genres" *ngIf="data.details.genres.length > 0">
                  <span *ngFor="let genre of data.details.genres; trackBy: trackByGenre" class="genre-tag">
                    {{ genre.name }}
                  </span>
                </div>
                
                <div class="action-buttons">
                  <button
                    type="button"
                    class="btn btn-primary trailer-btn"
                    (click)="openTrailer()"
                    *ngIf="getTrailerKey(data.videos)"
                  >
                    🎬 Watch Trailer
                  </button>
                  
                  <button
                    type="button"
                    class="btn btn-secondary favorite-btn"
                    (click)="toggleFavorite(data.details)"
                    [class.is-favorite]="favoritesService.isFavorite(data.details.id)"
                  >
                    {{ favoritesService.isFavorite(data.details.id) ? '❤️ Remove from Favorites' : '🤍 Add to Favorites' }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Content Section -->
      <div class="content-section">
        <div class="container">
          <!-- Overview -->
          <section class="overview-section" *ngIf="data.details.overview">
            <h2>Overview</h2>
            <p class="overview-text">{{ data.details.overview }}</p>
          </section>

          <!-- Cast -->
          <section class="cast-section" *ngIf="data.credits.cast.length > 0">
            <h2>Cast</h2>
            <div class="cast-grid">
              <div *ngFor="let actor of data.credits.cast.slice(0, 10); trackBy: trackByCast" class="cast-member">
                <div class="cast-photo">
                  <img
                    [src]="tmdbService.getImageUrl(actor.profile_path, 'w185')"
                    [alt]="actor.name"
                    loading="lazy"
                    (error)="onImageError($event)"
                  >
                </div>
                <div class="cast-info">
                  <h4 class="actor-name">{{ actor.name }}</h4>
                  <p class="character-name">{{ actor.character }}</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Director -->
          <section class="crew-section" *ngIf="getDirector(data.credits) as director">
            <h2>Director</h2>
            <div class="director-info">
              <strong>{{ director.name }}</strong>
            </div>
          </section>

          <!-- Additional Info -->
          <section class="additional-info">
            <h2>Additional Information</h2>
            <div class="info-grid">
              <div class="info-item" *ngIf="data.details.spoken_languages.length > 0">
                <strong>Languages:</strong>
                <span>{{ getLanguages(data.details.spoken_languages) }}</span>
              </div>
              <div class="info-item" *ngIf="data.details.production_countries.length > 0">
                <strong>Countries:</strong>
                <span>{{ getCountries(data.details.production_countries) }}</span>
              </div>
              <div class="info-item" *ngIf="data.details.budget > 0">
                <strong>Budget:</strong>
                <span>{{ formatCurrency(data.details.budget) }}</span>
              </div>
              <div class="info-item" *ngIf="data.details.revenue > 0">
                <strong>Revenue:</strong>
                <span>{{ formatCurrency(data.details.revenue) }}</span>
              </div>
            </div>
          </section>

          <!-- Similar Movies -->
          <section class="similar-section" *ngIf="data.similar.length > 0">
            <h2>Similar Movies</h2>
            <div class="similar-grid">
              <app-movie-card
                *ngFor="let movie of data.similar.slice(0, 6); trackBy: trackByMovie"
                [movie]="movie"
              ></app-movie-card>
            </div>
          </section>
        </div>
      </div>

      <!-- Trailer Modal -->
      <app-trailer-modal
        [isOpen]="showTrailer"
        [movieTitle]="data.details.title"
        [youtubeKey]="getTrailerKey(data.videos) || ''"
        (closeModal)="closeTrailer()"
      ></app-trailer-modal>
    </div>

    <ng-template #loadingTemplate>
      <div class="loading-state">
        <div class="loading-spinner"></div>
        <p>Loading movie details...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .movie-details-page {
      min-height: 100vh;
    }

    .hero-section {
      position: relative;
      min-height: 60vh;
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }

    .hero-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        to right,
        rgba(15, 23, 42, 0.95) 0%,
        rgba(30, 41, 59, 0.8) 50%,
        rgba(51, 65, 85, 0.6) 100%
      );
      display: flex;
      align-items: center;
      backdrop-filter: blur(2px);
    }

    .hero-content {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 2rem;
      align-items: start;
      padding: 2rem 0;
    }

    .movie-poster {
      position: sticky;
      top: 2rem;
    }

    .poster-image {
      width: 100%;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-hover);
    }

    .movie-info {
      color: white;
    }

    .movie-title {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      line-height: 1.2;
    }

    .movie-tagline {
      font-size: 1.25rem;
      margin-bottom: 1rem;
      opacity: 0.9;
    }

    .movie-meta {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }

    .release-date,
    .runtime {
      font-size: 1rem;
      opacity: 0.9;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 255, 255, 0.2);
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      backdrop-filter: blur(10px);
    }

    .rating-value {
      font-weight: 600;
      font-size: 1.125rem;
    }

    .rating-count {
      opacity: 0.8;
      font-size: 0.875rem;
    }

    .genres {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .genre-tag {
      background: rgba(255, 255, 255, 0.2);
      padding: 0.5rem 1rem;
      border-radius: 2rem;
      font-size: 0.875rem;
      backdrop-filter: blur(10px);
    }

    .action-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .trailer-btn {
      font-size: 1rem;
      padding: 0.75rem 2rem;
      background: var(--gradient-primary);
      border: none;
      color: white;
      box-shadow: var(--shadow);
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-hover);
      }
    }

    .favorite-btn {
      font-size: 1rem;
      padding: 0.75rem 2rem;
      background: transparent;
      border: 2px solid var(--accent-color);
      color: var(--accent-color);
      
      &:hover {
        background: var(--gradient-accent);
        color: white;
        transform: translateY(-2px);
      }
      
      &.is-favorite {
        background: var(--gradient-accent);
        color: white;
        border-color: var(--accent-color);
      }
    }

    .content-section {
      padding: 3rem 0;
    }

    .content-section section {
      margin-bottom: 3rem;
    }

    .content-section h2 {
      font-size: 1.75rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      color: var(--text-primary);
    }

    .overview-text {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary);
      max-width: 800px;
    }

    .cast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 1.5rem;
    }

    .cast-member {
      text-align: center;
    }

    .cast-photo {
      aspect-ratio: 2/3;
      overflow: hidden;
      border-radius: var(--border-radius);
      margin-bottom: 0.75rem;
      background: var(--border-color);
    }

    .cast-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .actor-name {
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
      color: var(--text-primary);
    }

    .character-name {
      font-size: 0.75rem;
      color: var(--text-secondary);
    }

    .director-info {
      font-size: 1.125rem;
      color: var(--text-primary);
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .info-item strong {
      color: var(--text-primary);
      font-size: 0.875rem;
    }

    .info-item span {
      color: var(--text-secondary);
    }

    .similar-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.5rem;
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 50vh;
      text-align: center;
    }

    .loading-state p {
      margin-top: 1rem;
      color: var(--text-secondary);
    }

    @media (max-width: 1024px) {
      .hero-content {
        grid-template-columns: 250px 1fr;
        gap: 1.5rem;
      }

      .movie-title {
        font-size: 2.5rem;
      }
    }

    @media (max-width: 768px) {
      .hero-content {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .movie-poster {
        max-width: 300px;
        margin: 0 auto;
        position: static;
      }

      .movie-title {
        font-size: 2rem;
      }

      .movie-meta {
        justify-content: center;
      }

      .action-buttons {
        justify-content: center;
      }

      .cast-grid {
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 1rem;
      }

      .similar-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 1rem;
      }
    }

    @media (max-width: 480px) {
      .content-section {
        padding: 2rem 0;
      }

      .movie-title {
        font-size: 1.75rem;
      }

      .trailer-btn,
      .favorite-btn {
        font-size: 0.875rem;
        padding: 0.625rem 1.25rem;
      }
    }
  `]
})
export class MovieDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  tmdbService = inject(TmdbService);
  favoritesService = inject(FavoritesService);

  movieData$!: Observable<MovieDetailsData | null>;
  showTrailer = false;

  ngOnInit() {
    this.movieData$ = this.route.params.pipe(
      switchMap(params => {
        const movieId = +params['id'];
        if (!movieId || isNaN(movieId)) {
          this.router.navigate(['/movies']);
          return of(null);
        }

        return forkJoin({
          details: this.tmdbService.getMovieDetails(movieId),
          credits: this.tmdbService.getMovieCredits(movieId),
          videos: this.tmdbService.getMovieVideos(movieId),
          similar: this.tmdbService.getSimilarMovies(movieId)
        }).pipe(
          switchMap(({ details, credits, videos, similar }) => {
            return of({
              details,
              credits,
              videos: videos.results,
              similar: similar.results
            });
          })
        );
      }),
      catchError(error => {
        console.error('Error loading movie details:', error);
        this.router.navigate(['/movies']);
        return of(null);
      })
    );
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatRuntime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  }

  getDirector(credits: Credits) {
    return credits.crew.find(person => person.job === 'Director');
  }

  getTrailerKey(videos: Video[]): string | null {
    const trailer = videos.find(video => 
      video.site === 'YouTube' && 
      (video.type === 'Trailer' || video.type === 'Teaser')
    );
    return trailer?.key || null;
  }

  openTrailer() {
    this.showTrailer = true;
  }

  closeTrailer() {
    this.showTrailer = false;
  }

  toggleFavorite(movie: MovieDetails) {
    this.favoritesService.toggleFavorite(movie);
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/no-image.jpg';
  }

  trackByGenre(index: number, genre: any): number {
    return genre.id;
  }

  trackByCast(index: number, cast: any): number {
    return cast.id;
  }

  trackByMovie(index: number, movie: any): number {
    return movie.id;
  }

  getLanguages(languages: any[]): string {
    return languages.map(lang => lang.english_name).join(', ');
  }

  getCountries(countries: any[]): string {
    return countries.map(country => country.name).join(', ');
  }
}