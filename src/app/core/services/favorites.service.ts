import { Injectable, signal } from '@angular/core';
import { Movie } from '../interfaces/movie.interface';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private _favorites = signal<Movie[]>([]);
  
  favorites = this._favorites.asReadonly();

  constructor() {
    this.loadFavorites();
  }

  private loadFavorites(): void {
    const saved = localStorage.getItem('movieFavorites');
    if (saved) {
      try {
        const favorites = JSON.parse(saved);
        this._favorites.set(favorites);
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }

  private saveFavorites(): void {
    localStorage.setItem('movieFavorites', JSON.stringify(this._favorites()));
  }

  addToFavorites(movie: Movie): void {
    const current = this._favorites();
    if (!this.isFavorite(movie.id)) {
      this._favorites.set([...current, movie]);
      this.saveFavorites();
    }
  }

  removeFromFavorites(movieId: number): void {
    const current = this._favorites();
    this._favorites.set(current.filter(movie => movie.id !== movieId));
    this.saveFavorites();
  }

  toggleFavorite(movie: Movie): void {
    if (this.isFavorite(movie.id)) {
      this.removeFromFavorites(movie.id);
    } else {
      this.addToFavorites(movie);
    }
  }

  isFavorite(movieId: number): boolean {
    return this._favorites().some(movie => movie.id === movieId);
  }

  clearFavorites(): void {
    this._favorites.set([]);
    localStorage.removeItem('movieFavorites');
  }
}