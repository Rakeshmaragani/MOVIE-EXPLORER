import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-trailer-modal',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="modal-overlay" *ngIf="isOpen" (click)="onOverlayClick($event)" role="dialog" aria-modal="true" [attr.aria-label]="'Trailer for ' + movieTitle">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">{{ movieTitle }} - Trailer</h2>
          <button
            type="button"
            class="close-btn"
            (click)="close()"
            aria-label="Close trailer"
          >
            ✕
          </button>
        </div>
        
        <div class="modal-body">
          <div *ngIf="trailerUrl; else noTrailerTemplate" class="video-container">
            <iframe
              [src]="trailerUrl"
              frameborder="0"
              allowfullscreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              [title]="movieTitle + ' trailer'"
            ></iframe>
          </div>
          
          <ng-template #noTrailerTemplate>
            <div class="no-trailer">
              <div class="no-trailer-icon">🎬</div>
              <h3>No trailer available</h3>
              <p>Sorry, no trailer is available for this movie.</p>
            </div>
          </ng-template>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }

    .modal-content {
      background: var(--surface-color);
      border-radius: var(--border-radius);
      max-width: 900px;
      width: 100%;
      max-height: 90vh;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid var(--border-color);
    }

    .modal-title {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--text-primary);
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 0.25rem;
      border-radius: 50%;
      width: 2rem;
      height: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition);

      &:hover {
        background: var(--border-color);
        color: var(--text-primary);
      }
    }

    .modal-body {
      padding: 0;
    }

    .video-container {
      position: relative;
      width: 100%;
      height: 0;
      padding-bottom: 56.25%; /* 16:9 aspect ratio */
    }

    .video-container iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    .no-trailer {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      text-align: center;
    }

    .no-trailer-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .no-trailer h3 {
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .no-trailer p {
      color: var(--text-secondary);
    }

    @media (max-width: 768px) {
      .modal-overlay {
        padding: 0.5rem;
      }

      .modal-header {
        padding: 1rem;
      }

      .modal-title {
        font-size: 1.125rem;
      }

      .no-trailer {
        padding: 2rem 1rem;
      }
    }
  `]
})
export class TrailerModalComponent implements OnInit, OnDestroy {
  @Input() isOpen = false;
  @Input() movieTitle = '';
  @Input() youtubeKey = '';
  @Output() closeModal = new EventEmitter<void>();

  trailerUrl: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    if (this.youtubeKey) {
      const url = `https://www.youtube.com/embed/${this.youtubeKey}?autoplay=1&rel=0`;
      this.trailerUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }

    // Add escape key listener
    document.addEventListener('keydown', this.onEscapeKey);
    
    // Prevent body scroll when modal is open
    if (this.isOpen) {
      document.body.style.overflow = 'hidden';
    }
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.onEscapeKey);
    document.body.style.overflow = '';
  }

  private onEscapeKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.isOpen) {
      this.close();
    }
  };

  onOverlayClick(event: Event) {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  close() {
    document.body.style.overflow = '';
    this.closeModal.emit();
  }
}