import { Component, Input, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Movie } from '../../../core/interfaces/movie.interface';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule, MovieCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="carousel-container" *ngIf="movies.length > 0">
      <div class="carousel-header">
        <h2 class="carousel-title">{{ title }}</h2>
        <div class="carousel-controls">
          <button 
            type="button" 
            class="carousel-btn prev-btn"
            (click)="scrollLeft()"
            [disabled]="currentIndex === 0"
            aria-label="Previous movies"
          >
            ‹
          </button>
          <button 
            type="button" 
            class="carousel-btn next-btn"
            (click)="scrollRight()"
            [disabled]="currentIndex >= maxIndex"
            aria-label="Next movies"
          >
            ›
          </button>
        </div>
      </div>
      
      <div class="carousel-wrapper">
        <div 
          class="carousel-track"
          [style.transform]="'translateX(' + translateX + 'px)'"
        >
          <div 
            *ngFor="let movie of movies; trackBy: trackByMovie" 
            class="carousel-item"
          >
            <app-movie-card [movie]="movie"></app-movie-card>
          </div>
        </div>
      </div>
      
      <div class="carousel-indicators" *ngIf="showIndicators">
        <button
          *ngFor="let indicator of indicators; let i = index"
          type="button"
          class="indicator"
          [class.active]="i === Math.floor(currentIndex / itemsPerView)"
          (click)="goToSlide(i)"
          [attr.aria-label]="'Go to slide ' + (i + 1)"
        ></button>
      </div>
    </div>
  `,
  styles: [`
    .carousel-container {
      margin: 2rem 0;
    }

    .carousel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .carousel-title {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .carousel-controls {
      display: flex;
      gap: 0.5rem;
    }

    .carousel-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: none;
      background: var(--gradient-primary);
      color: white;
      font-size: 1.5rem;
      font-weight: bold;
      cursor: pointer;
      transition: var(--transition);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--shadow);

      &:hover:not(:disabled) {
        transform: scale(1.1);
        box-shadow: var(--shadow-hover);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
      }
    }

    .carousel-wrapper {
      overflow: hidden;
      border-radius: var(--border-radius);
    }

    .carousel-track {
      display: flex;
      gap: 1.5rem;
      transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      padding: 0.5rem;
    }

    .carousel-item {
      flex: 0 0 280px;
      min-width: 280px;
    }

    .carousel-indicators {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }

    .indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: none;
      background: var(--border-color);
      cursor: pointer;
      transition: var(--transition);

      &.active {
        background: var(--primary-color);
        transform: scale(1.2);
      }

      &:hover {
        background: var(--primary-color);
        opacity: 0.7;
      }
    }

    @media (max-width: 1200px) {
      .carousel-item {
        flex: 0 0 250px;
        min-width: 250px;
      }
    }

    @media (max-width: 768px) {
      .carousel-item {
        flex: 0 0 200px;
        min-width: 200px;
      }

      .carousel-title {
        font-size: 1.5rem;
      }

      .carousel-btn {
        width: 40px;
        height: 40px;
        font-size: 1.25rem;
      }
    }

    @media (max-width: 480px) {
      .carousel-item {
        flex: 0 0 160px;
        min-width: 160px;
      }

      .carousel-track {
        gap: 1rem;
      }
    }
  `]
})
export class CarouselComponent implements OnInit, OnDestroy {
  @Input() movies: Movie[] = [];
  @Input() title: string = 'Movies';
  @Input() showIndicators: boolean = true;
  @Input() autoPlay: boolean = false;
  @Input() autoPlayInterval: number = 5000;

  currentIndex = 0;
  translateX = 0;
  itemsPerView = 4;
  itemWidth = 280 + 24; // item width + gap
  maxIndex = 0;
  indicators: number[] = [];
  private autoPlayTimer?: number;
  Math = Math;

  ngOnInit() {
    this.updateCarouselSettings();
    this.updateIndicators();
    
    if (this.autoPlay) {
      this.startAutoPlay();
    }

    // Update on window resize
    window.addEventListener('resize', this.updateCarouselSettings.bind(this));
  }

  ngOnDestroy() {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
    }
    window.removeEventListener('resize', this.updateCarouselSettings.bind(this));
  }

  private updateCarouselSettings() {
    const width = window.innerWidth;
    
    if (width <= 480) {
      this.itemsPerView = 2;
      this.itemWidth = 160 + 16;
    } else if (width <= 768) {
      this.itemsPerView = 3;
      this.itemWidth = 200 + 24;
    } else if (width <= 1200) {
      this.itemsPerView = 4;
      this.itemWidth = 250 + 24;
    } else {
      this.itemsPerView = 4;
      this.itemWidth = 280 + 24;
    }

    this.maxIndex = Math.max(0, this.movies.length - this.itemsPerView);
    this.currentIndex = Math.min(this.currentIndex, this.maxIndex);
    this.updateTranslateX();
    this.updateIndicators();
  }

  private updateIndicators() {
    const indicatorCount = Math.ceil(this.movies.length / this.itemsPerView);
    this.indicators = Array.from({ length: indicatorCount }, (_, i) => i);
  }

  private updateTranslateX() {
    this.translateX = -this.currentIndex * this.itemWidth;
  }

  scrollLeft() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateTranslateX();
    }
  }

  scrollRight() {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex++;
      this.updateTranslateX();
    }
  }

  goToSlide(slideIndex: number) {
    this.currentIndex = Math.min(slideIndex * this.itemsPerView, this.maxIndex);
    this.updateTranslateX();
  }

  private startAutoPlay() {
    this.autoPlayTimer = window.setInterval(() => {
      if (this.currentIndex >= this.maxIndex) {
        this.currentIndex = 0;
      } else {
        this.currentIndex++;
      }
      this.updateTranslateX();
    }, this.autoPlayInterval);
  }

  trackByMovie(index: number, movie: Movie): number {
    return movie.id;
  }
}