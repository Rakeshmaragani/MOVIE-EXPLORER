import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, catchError, of, map } from 'rxjs';
import { TmdbService } from '../../../../core/services/tmdb.service';
import { MoviesResponse, Movie } from '../../../../core/interfaces/movie.interface';
import { MovieCardComponent } from '../../../../shared/components/movie-card/movie-card.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { FiltersSidebarComponent } from '../../components/filters-sidebar.component';
import { AboutSectionComponent } from '../../../../shared/components/about-section/about-section.component';
import { CarouselComponent } from '../../../../shared/components/carousel/carousel.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, MovieCardComponent, PaginationComponent, FiltersSidebarComponent, AboutSectionComponent, CarouselComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="movie-list-page">
      <div class="container">
        <div class="hero-section">
          <div class="hero-background"></div>
          <div class="hero-content">
            <h1 class="hero-title gradient-text">Discover Cinema Magic</h1>
            <p class="hero-subtitle">
              Explore thousands of movies, discover hidden gems, and dive deep into the world of cinema
            </p>
            <div class="hero-stats">
              <div class="stat-item">
                <span class="stat-number">500K+</span>
                <span class="stat-label">Movies</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">Real-time</span>
                <span class="stat-label">Search</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">HD</span>
                <span class="stat-label">Trailers</span>
              </div>
            </div>
            <div class="hero-features">
              <span class="feature-tag">🎬 Latest Releases</span>
              <span class="feature-tag">⭐ Top Rated</span>
              <span class="feature-tag">🔥 Trending Now</span>
            </div>
          </div>
        </div>

        <div class="page-header">
          <div class="tech-info">
            <h2>Built with Modern Technology</h2>
            <div class="tech-stack">
              <span class="tech-badge">Angular 17</span>
              <span class="tech-badge">TypeScript</span>
              <span class="tech-badge">RxJS</span>
              <span class="tech-badge">SCSS</span>
              <span class="tech-badge">PWA</span>
              <span class="tech-badge">TMDb API</span>
            </div>
          </div>
        </div>

        <!-- Featured Carousels -->
        <div class="carousels-section" *ngIf="!getCurrentSearchQuery()">
          <app-carousel 
            [movies]="(trendingMovies$ | async) ?? []"
            title="🔥 Trending This Week"
            [autoPlay]="true"
            [autoPlayInterval]="6000"
          ></app-carousel>
          
          <app-carousel 
            [movies]="(topRatedMovies$ | async) ?? []"
            title="⭐ Top Rated Movies"
            [showIndicators]="false"
          ></app-carousel>
          
          <app-carousel 
            [movies]="(upcomingMovies$ | async) ?? []"
            title="🎬 Coming Soon"
            [showIndicators]="false"
          ></app-carousel>
        </div>

        <div class="content-layout">
          <app-filters-sidebar class="sidebar"></app-filters-sidebar>
          
          <main class="main-content">
            <div *ngIf="movies$ | async as moviesData; else loadingTemplate" class="movies-section">
              <div class="section-header">
                <h2>
                  {{ getCurrentSearchQuery() ? 'Search Results' : 'Popular Movies' }}
                  <span class="results-count" *ngIf="moviesData.total_results">
                    ({{ moviesData.total_results | number }} results)
                  </span>
                </h2>
              </div>

              <div *ngIf="moviesData.results.length > 0; else noResultsTemplate" class="movies-grid">
                <app-movie-card
                  *ngFor="let movie of moviesData.results; trackBy: trackByMovie"
                  [movie]="movie"
                ></app-movie-card>
              </div>

              <app-pagination
                *ngIf="moviesData.total_pages > 1"
                [currentPage]="getCurrentPage()"
                [totalPages]="Math.min(moviesData.total_pages, 500)"
                (pageChange)="onPageChange($event)"
              ></app-pagination>
            </div>

            <ng-template #loadingTemplate>
              <div class="loading-state">
                <div class="loading-spinner"></div>
                <p>Loading movies...</p>
              </div>
            </ng-template>

            <ng-template #noResultsTemplate>
              <div class="no-results">
                <div class="no-results-icon">🎬</div>
                <h3>No movies found</h3>
                <p>Try adjusting your search terms or filters.</p>
                <button
                  type="button"
                  class="btn btn-primary"
                  (click)="clearFilters()"
                >
                  Clear Filters
                </button>
              </div>
            </ng-template>
          </main>
        </div>
        
        <app-about-section></app-about-section>
      </div>
    </div>
  `,
  styles: [`
    .movie-list-page {
      min-height: calc(100vh - 200px);
    }

    .hero-section {
      position: relative;
      padding: 4rem 0;
      margin-bottom: 3rem;
      overflow: hidden;
    }

    .hero-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(229, 9, 20, 0.1) 0%, rgba(0, 212, 255, 0.1) 100%);
      z-index: -1;
    }

    .hero-content {
      text-align: center;
      max-width: 800px;
      margin: 0 auto;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: 1rem;
      line-height: 1.1;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .hero-stats {
      display: flex;
      justify-content: center;
      gap: 3rem;
      margin-bottom: 2rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: var(--primary-color);
    }

    .stat-label {
      font-size: 0.875rem;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .hero-features {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .feature-tag {
      background: rgba(229, 9, 20, 0.1);
      border: 1px solid var(--primary-color);
      padding: 0.5rem 1rem;
      border-radius: 25px;
      font-size: 0.875rem;
      color: var(--primary-color);
      font-weight: 500;
    }

    .page-header {
      text-align: center;
      margin-bottom: 2rem;
      padding: 2rem 0;
    }

    .tech-info h2 {
      font-size: 1.75rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    .tech-stack {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .tech-badge {
      background: var(--gradient-secondary);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 500;
      box-shadow: 0 2px 10px rgba(0, 212, 255, 0.3);
    }

    .carousels-section {
      margin: 3rem 0;
      padding: 0 1rem;
    }

    .content-layout {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 2rem;
      align-items: start;
    }

    .section-header {
      margin-bottom: 1.5rem;
    }

    .section-header h2 {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .results-count {
      font-size: 1rem;
      font-weight: 400;
      color: var(--text-secondary);
    }

    .movies-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      text-align: center;
    }

    .loading-state p {
      margin-top: 1rem;
      color: var(--text-secondary);
    }

    .no-results {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      text-align: center;
    }

    .no-results-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .no-results h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .no-results p {
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
    }

    @media (max-width: 1024px) {
      .content-layout {
        grid-template-columns: 250px 1fr;
        gap: 1rem;
      }

      .movies-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
      }
    }

    @media (max-width: 768px) {
      .movie-list-page {
        padding: 1rem 0;
      }

      .page-header h1 {
        font-size: 2rem;
      }

      .content-layout {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .movies-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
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
export class MovieListComponent implements OnInit {
  tmdbService = inject(TmdbService);
  
  movies$!: Observable<MoviesResponse>;
  trendingMovies$!: Observable<Movie[]>;
  topRatedMovies$!: Observable<Movie[]>;
  upcomingMovies$!: Observable<Movie[]>;
  Math = Math;

  ngOnInit() {
    this.movies$ = this.tmdbService.movies$.pipe(
      catchError(error => {
        console.error('Error loading movies:', error);
        return of({
          page: 1,
          results: [],
          total_pages: 0,
          total_results: 0
        });
      })
    );

    // Initialize carousel data
    this.trendingMovies$ = this.tmdbService.getTrendingMovies('week').pipe(
      map(response => response.results.slice(0, 12)),
      catchError(() => of([]))
    );

    this.topRatedMovies$ = this.tmdbService.getTopRatedMovies().pipe(
      map(response => response.results.slice(0, 12)),
      catchError(() => of([]))
    );

    this.upcomingMovies$ = this.tmdbService.getUpcomingMovies().pipe(
      map(response => response.results.slice(0, 12)),
      catchError(() => of([]))
    );
  }

  getCurrentSearchQuery(): string {
    return this.tmdbService.getCurrentSearchQuery();
  }

  getCurrentPage(): number {
    return this.tmdbService.getCurrentPage();
  }

  onPageChange(page: number): void {
    this.tmdbService.updatePage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  clearFilters(): void {
    this.tmdbService.resetFilters();
  }

  trackByMovie(index: number, movie: any): number {
    return movie.id;
  }
}