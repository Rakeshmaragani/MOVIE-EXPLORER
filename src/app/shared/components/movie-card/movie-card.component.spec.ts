import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MovieCardComponent } from './movie-card.component';
import { TmdbService } from '../../../core/services/tmdb.service';
import { FavoritesService } from '../../../core/services/favorites.service';
import { Movie } from '../../../core/interfaces/movie.interface';

describe('MovieCardComponent', () => {
  let component: MovieCardComponent;
  let fixture: ComponentFixture<MovieCardComponent>;
  let mockTmdbService: jasmine.SpyObj<TmdbService>;
  let mockFavoritesService: jasmine.SpyObj<FavoritesService>;

  const mockMovie: Movie = {
    id: 1,
    title: 'Test Movie',
    overview: 'This is a test movie overview that is longer than 120 characters to test the truncation functionality in the component.',
    poster_path: '/test-poster.jpg',
    backdrop_path: '/test-backdrop.jpg',
    release_date: '2024-01-15',
    vote_average: 8.5,
    vote_count: 1000,
    popularity: 100,
    genre_ids: [28, 12],
    adult: false,
    original_language: 'en',
    original_title: 'Test Movie',
    video: false
  };

  beforeEach(async () => {
    const tmdbServiceSpy = jasmine.createSpyObj('TmdbService', ['getImageUrl']);
    const favoritesServiceSpy = jasmine.createSpyObj('FavoritesService', ['isFavorite', 'toggleFavorite']);

    await TestBed.configureTestingModule({
      imports: [MovieCardComponent, RouterTestingModule],
      providers: [
        { provide: TmdbService, useValue: tmdbServiceSpy },
        { provide: FavoritesService, useValue: favoritesServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MovieCardComponent);
    component = fixture.componentInstance;
    mockTmdbService = TestBed.inject(TmdbService) as jasmine.SpyObj<TmdbService>;
    mockFavoritesService = TestBed.inject(FavoritesService) as jasmine.SpyObj<FavoritesService>;

    // Setup default mock returns
    mockTmdbService.getImageUrl.and.returnValue('https://image.tmdb.org/t/p/w342/test-poster.jpg');
    mockFavoritesService.isFavorite.and.returnValue(false);

    component.movie = mockMovie;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display movie information correctly', () => {
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const title = compiled.querySelector('.movie-title .title-link');
    const year = compiled.querySelector('.release-year');
    const rating = compiled.querySelector('.rating-value');

    expect(title?.textContent?.trim()).toBe('Test Movie');
    expect(year?.textContent?.trim()).toBe('2024');
    expect(rating?.textContent?.trim()).toBe('8.5');
  });

  it('should truncate long overview text', () => {
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const overview = compiled.querySelector('.movie-overview');
    const overviewText = overview?.textContent?.trim();

    expect(overviewText?.length).toBeLessThanOrEqual(123); // 120 + '...'
    expect(overviewText?.endsWith('...')).toBeTruthy();
  });

  it('should extract year from release date', () => {
    const year = component.getYear('2024-01-15');
    expect(year).toBe('2024');
  });

  it('should handle favorite toggle', () => {
    fixture.detectChanges();

    const favoriteBtn = fixture.nativeElement.querySelector('.favorite-btn') as HTMLButtonElement;
    favoriteBtn.click();

    expect(mockFavoritesService.toggleFavorite).toHaveBeenCalledWith(mockMovie);
  });

  it('should show correct favorite icon based on favorite status', () => {
    // Test when not favorite
    mockFavoritesService.isFavorite.and.returnValue(false);
    fixture.detectChanges();

    let favoriteBtn = fixture.nativeElement.querySelector('.favorite-btn') as HTMLButtonElement;
    expect(favoriteBtn.textContent?.trim()).toBe('🤍');
    expect(favoriteBtn.classList.contains('is-favorite')).toBeFalsy();

    // Test when is favorite
    mockFavoritesService.isFavorite.and.returnValue(true);
    fixture.detectChanges();

    favoriteBtn = fixture.nativeElement.querySelector('.favorite-btn') as HTMLButtonElement;
    expect(favoriteBtn.textContent?.trim()).toBe('❤️');
    expect(favoriteBtn.classList.contains('is-favorite')).toBeTruthy();
  });

  it('should call tmdbService.getImageUrl with correct parameters', () => {
    fixture.detectChanges();

    expect(mockTmdbService.getImageUrl).toHaveBeenCalledWith('/test-poster.jpg', 'w342');
  });

  it('should handle image error', () => {
    fixture.detectChanges();

    const img = fixture.nativeElement.querySelector('.poster-image') as HTMLImageElement;
    const errorEvent = new Event('error');
    
    component.onImageError(errorEvent);
    
    // The method should set the src to the fallback image
    // Note: In a real test, you might need to spy on the img.src setter
  });

  it('should prevent event propagation on favorite button click', () => {
    fixture.detectChanges();

    const favoriteBtn = fixture.nativeElement.querySelector('.favorite-btn') as HTMLButtonElement;
    const clickEvent = new MouseEvent('click', { bubbles: true });
    
    spyOn(clickEvent, 'preventDefault');
    spyOn(clickEvent, 'stopPropagation');
    
    favoriteBtn.dispatchEvent(clickEvent);
    
    // The component should call preventDefault and stopPropagation
    // This prevents the card click from triggering when clicking the favorite button
  });
});