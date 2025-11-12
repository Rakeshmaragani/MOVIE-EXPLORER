import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, combineLatest, debounceTime, distinctUntilChanged, switchMap, startWith } from 'rxjs';
import { environment } from '../../../environments/environment';
import { 
  Movie, 
  MovieDetails, 
  MoviesResponse, 
  GenresResponse, 
  Credits, 
  VideosResponse, 
  MovieFilters,
  SimilarMoviesResponse,
  Genre
} from '../interfaces/movie.interface';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {
  private http = inject(HttpClient);
  private baseUrl = environment.tmdbBaseUrl;

  // State management with BehaviorSubjects
  private searchQuerySubject = new BehaviorSubject<string>('');
  private filtersSubject = new BehaviorSubject<MovieFilters>({});
  private currentPageSubject = new BehaviorSubject<number>(1);

  // Public observables
  searchQuery$ = this.searchQuerySubject.asObservable();
  filters$ = this.filtersSubject.asObservable();
  currentPage$ = this.currentPageSubject.asObservable();

  // Combined search with debouncing
  movies$ = combineLatest([
    this.searchQuery$.pipe(debounceTime(300), distinctUntilChanged()),
    this.filters$,
    this.currentPage$
  ]).pipe(
    switchMap(([query, filters, page]) => {
      if (query.trim()) {
        return this.searchMovies(query, page, filters);
      } else {
        return this.getPopularMovies(page, filters);
      }
    })
  );

  // Update search query
  updateSearchQuery(query: string): void {
    this.searchQuerySubject.next(query);
    this.currentPageSubject.next(1); // Reset to first page
  }

  // Update filters
  updateFilters(filters: MovieFilters): void {
    this.filtersSubject.next({ ...this.filtersSubject.value, ...filters });
    this.currentPageSubject.next(1); // Reset to first page
  }

  // Update current page
  updatePage(page: number): void {
    this.currentPageSubject.next(page);
  }

  // Get current state values
  getCurrentSearchQuery(): string {
    return this.searchQuerySubject.value;
  }

  getCurrentFilters(): MovieFilters {
    return this.filtersSubject.value;
  }

  getCurrentPage(): number {
    return this.currentPageSubject.value;
  }

  // API Methods
  getPopularMovies(page: number = 1, filters?: MovieFilters): Observable<MoviesResponse> {
    let params = new HttpParams()
      .set('page', page.toString());

    if (filters?.genres?.length) {
      params = params.set('with_genres', filters.genres.join(','));
    }
    if (filters?.minRating) {
      params = params.set('vote_average.gte', filters.minRating.toString());
    }
    if (filters?.maxRating) {
      params = params.set('vote_average.lte', filters.maxRating.toString());
    }
    if (filters?.year) {
      params = params.set('year', filters.year.toString());
    }
    if (filters?.sortBy) {
      params = params.set('sort_by', filters.sortBy);
    }

    const endpoint = filters?.genres?.length || filters?.minRating || filters?.maxRating || filters?.year || filters?.sortBy
      ? '/discover/movie'
      : '/movie/popular';

    return this.http.get<MoviesResponse>(`${this.baseUrl}${endpoint}`, { params });
  }

  getTrendingMovies(timeWindow: 'day' | 'week' = 'week', page: number = 1): Observable<MoviesResponse> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<MoviesResponse>(`${this.baseUrl}/trending/movie/${timeWindow}`, { params });
  }

  searchMovies(query: string, page: number = 1, filters?: MovieFilters): Observable<MoviesResponse> {
    let params = new HttpParams()
      .set('query', query)
      .set('page', page.toString());

    if (filters?.year) {
      params = params.set('year', filters.year.toString());
    }

    return this.http.get<MoviesResponse>(`${this.baseUrl}/search/movie`, { params });
  }

  getMovieDetails(movieId: number): Observable<MovieDetails> {
    return this.http.get<MovieDetails>(`${this.baseUrl}/movie/${movieId}`);
  }

  getMovieCredits(movieId: number): Observable<Credits> {
    return this.http.get<Credits>(`${this.baseUrl}/movie/${movieId}/credits`);
  }

  getMovieVideos(movieId: number): Observable<VideosResponse> {
    return this.http.get<VideosResponse>(`${this.baseUrl}/movie/${movieId}/videos`);
  }

  getSimilarMovies(movieId: number, page: number = 1): Observable<SimilarMoviesResponse> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<SimilarMoviesResponse>(`${this.baseUrl}/movie/${movieId}/similar`, { params });
  }

  getGenres(): Observable<GenresResponse> {
    return this.http.get<GenresResponse>(`${this.baseUrl}/genre/movie/list`);
  }

  getTopRatedMovies(page: number = 1): Observable<MoviesResponse> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<MoviesResponse>(`${this.baseUrl}/movie/top_rated`, { params });
  }

  getUpcomingMovies(page: number = 1): Observable<MoviesResponse> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<MoviesResponse>(`${this.baseUrl}/movie/upcoming`, { params });
  }

  getNowPlayingMovies(page: number = 1): Observable<MoviesResponse> {
    const params = new HttpParams().set('page', page.toString());
    return this.http.get<MoviesResponse>(`${this.baseUrl}/movie/now_playing`, { params });
  }

  // Utility methods
  getImageUrl(path: string | null, size: string = 'w500'): string {
    if (!path) return '/assets/no-image.jpg';
    return `${environment.tmdbImageBaseUrl}/${size}${path}`;
  }

  getYouTubeEmbedUrl(key: string): string {
    return `https://www.youtube.com/embed/${key}`;
  }

  // Reset all filters and search
  resetFilters(): void {
    this.searchQuerySubject.next('');
    this.filtersSubject.next({});
    this.currentPageSubject.next(1);
  }
}