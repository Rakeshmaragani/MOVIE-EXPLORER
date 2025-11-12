import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TmdbService } from './tmdb.service';
import { environment } from '../../../environments/environment';

describe('TmdbService', () => {
  let service: TmdbService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TmdbService]
    });
    service = TestBed.inject(TmdbService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch popular movies', () => {
    const mockResponse = {
      page: 1,
      results: [
        {
          id: 1,
          title: 'Test Movie',
          overview: 'Test overview',
          poster_path: '/test.jpg',
          backdrop_path: '/test-backdrop.jpg',
          release_date: '2024-01-01',
          vote_average: 8.5,
          vote_count: 1000,
          popularity: 100,
          genre_ids: [28, 12],
          adult: false,
          original_language: 'en',
          original_title: 'Test Movie',
          video: false
        }
      ],
      total_pages: 1,
      total_results: 1
    };

    service.getPopularMovies().subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(response.results.length).toBe(1);
      expect(response.results[0].title).toBe('Test Movie');
    });

    const req = httpMock.expectOne(`${environment.tmdbBaseUrl}/movie/popular?page=1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should search movies', () => {
    const query = 'test movie';
    const mockResponse = {
      page: 1,
      results: [],
      total_pages: 0,
      total_results: 0
    };

    service.searchMovies(query).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.tmdbBaseUrl}/search/movie?query=${encodeURIComponent(query)}&page=1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should get movie details', () => {
    const movieId = 123;
    const mockMovie = {
      id: movieId,
      title: 'Test Movie Details',
      overview: 'Detailed overview',
      poster_path: '/test.jpg',
      backdrop_path: '/test-backdrop.jpg',
      release_date: '2024-01-01',
      vote_average: 8.5,
      vote_count: 1000,
      popularity: 100,
      genre_ids: [28, 12],
      adult: false,
      original_language: 'en',
      original_title: 'Test Movie Details',
      video: false,
      runtime: 120,
      genres: [{ id: 28, name: 'Action' }],
      production_companies: [],
      production_countries: [],
      spoken_languages: [],
      status: 'Released',
      tagline: 'Test tagline',
      budget: 1000000,
      revenue: 5000000,
      homepage: 'https://test.com',
      imdb_id: 'tt1234567'
    };

    service.getMovieDetails(movieId).subscribe(movie => {
      expect(movie).toEqual(mockMovie);
      expect(movie.id).toBe(movieId);
    });

    const req = httpMock.expectOne(`${environment.tmdbBaseUrl}/movie/${movieId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockMovie);
  });

  it('should generate correct image URL', () => {
    const path = '/test-image.jpg';
    const size = 'w500';
    const expectedUrl = `${environment.tmdbImageBaseUrl}/${size}${path}`;
    
    const result = service.getImageUrl(path, size);
    expect(result).toBe(expectedUrl);
  });

  it('should return default image for null path', () => {
    const result = service.getImageUrl(null);
    expect(result).toBe('/assets/no-image.jpg');
  });

  it('should update search query and reset page', () => {
    const query = 'new search';
    
    service.updateSearchQuery(query);
    
    expect(service.getCurrentSearchQuery()).toBe(query);
    expect(service.getCurrentPage()).toBe(1);
  });

  it('should update filters and reset page', () => {
    const filters = { minRating: 7, genres: [28, 12] };
    
    service.updateFilters(filters);
    
    const currentFilters = service.getCurrentFilters();
    expect(currentFilters.minRating).toBe(7);
    expect(currentFilters.genres).toEqual([28, 12]);
    expect(service.getCurrentPage()).toBe(1);
  });
});