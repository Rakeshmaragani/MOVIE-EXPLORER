import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TmdbService } from '../../../core/services/tmdb.service';
import { ThemeService } from '../../../core/services/theme.service';
import { FavoritesService } from '../../../core/services/favorites.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <a routerLink="/movies" class="logo-link">
              <div class="logo-content">
                <span class="logo-icon">🎬</span>
                <div class="logo-text">
                  <h1 class="gradient-text">Movie Explorer</h1>
                  <span class="logo-subtitle">Discover Cinema Magic</span>
                </div>
              </div>
            </a>
          </div>

          <div class="search-container">
            <div class="search-box">
              <input
                type="search"
                [(ngModel)]="searchQuery"
                (input)="onSearchChange()"
                placeholder="Search movies..."
                class="search-input"
                aria-label="Search movies"
              >
              <button 
                type="button" 
                class="search-clear"
                *ngIf="searchQuery"
                (click)="clearSearch()"
                aria-label="Clear search"
              >
                ✕
              </button>
            </div>
          </div>

          <div class="header-actions">
            <a
              class="favorites-btn"
              routerLink="/movies/favorites"
              [attr.aria-label]="'Favorites (' + favoritesService.favorites().length + ')'"
            >
              ❤️ {{ favoritesService.favorites().length }}
            </a>
            
            <button
              type="button"
              class="theme-toggle"
              (click)="themeService.toggleTheme()"
              [attr.aria-label]="'Switch to ' + (themeService.currentTheme() === 'light' ? 'dark' : 'light') + ' theme'"
            >
              {{ themeService.currentTheme() === 'light' ? '🌙' : '☀️' }}
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: rgba(26, 26, 26, 0.95);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-color);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 0;
      gap: 1rem;
    }

    .logo-link {
      text-decoration: none;
      color: var(--text-primary);
    }

    .logo-content {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo-icon {
      font-size: 2rem;
      animation: pulse 2s infinite;
    }

    .logo-text h1 {
      font-size: 1.5rem;
      font-weight: 800;
      margin: 0;
      line-height: 1;
    }

    .logo-subtitle {
      font-size: 0.75rem;
      color: var(--text-secondary);
      font-weight: 400;
      letter-spacing: 0.5px;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .search-container {
      flex: 1;
      max-width: 500px;
      margin: 0 2rem;
    }

    .search-box {
      position: relative;
      width: 100%;
    }

    .search-input {
      width: 100%;
      padding: 0.75rem 1rem;
      padding-right: 2.5rem;
      border: 2px solid var(--border-color);
      border-radius: var(--border-radius);
      font-size: 1rem;
      background: var(--surface-color);
      color: var(--text-primary);
      transition: var(--transition);
      backdrop-filter: blur(10px);

      &:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        transform: translateY(-1px);
      }

      &::placeholder {
        color: var(--text-secondary);
      }
    }

    .search-clear {
      position: absolute;
      right: 0.5rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      font-size: 1rem;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 0.25rem;
      border-radius: 50%;
      width: 1.5rem;
      height: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        background: var(--border-color);
      }
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .favorites-btn,
    .theme-toggle {
      background: var(--gradient-surface);
      border: 2px solid var(--border-color);
      padding: 0.5rem 1rem;
      border-radius: var(--border-radius);
      cursor: pointer;
      font-size: 0.875rem;
      color: var(--text-primary);
      transition: var(--transition);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.25rem;
      min-height: 44px;
      backdrop-filter: blur(10px);
      box-shadow: var(--shadow);

      &:hover {
        background: var(--gradient-primary);
        color: white;
        transform: translateY(-2px);
        box-shadow: var(--shadow-hover);
        border-color: var(--primary-color);
      }
    }

    @media (max-width: 768px) {
      .header-content {
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .logo h1 {
        font-size: 1.25rem;
      }

      .search-container {
        order: 3;
        flex-basis: 100%;
        margin: 0;
      }

      .header-actions {
        gap: 0.25rem;
      }

      .favorites-btn,
      .theme-toggle {
        padding: 0.5rem;
        font-size: 0.75rem;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  tmdbService = inject(TmdbService);
  themeService = inject(ThemeService);
  favoritesService = inject(FavoritesService);
  
  searchQuery = '';

  ngOnInit() {
    // Initialize search query from service
    this.searchQuery = this.tmdbService.getCurrentSearchQuery();
  }

  onSearchChange() {
    this.tmdbService.updateSearchQuery(this.searchQuery);
  }

  clearSearch() {
    this.searchQuery = '';
    this.tmdbService.updateSearchQuery('');
  }
}