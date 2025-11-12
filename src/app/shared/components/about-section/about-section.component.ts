import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="about-section">
      <div class="container">
        <div class="about-content">
          <div class="about-header">
            <h2 class="gradient-text">About Movie Explorer</h2>
            <p class="about-subtitle">A modern, feature-rich movie discovery platform</p>
          </div>
          
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">🔍</div>
              <h3>Smart Search</h3>
              <p>Real-time search with debounced input and intelligent filtering</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">🎬</div>
              <h3>Rich Details</h3>
              <p>Comprehensive movie information with cast, crew, and trailers</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">❤️</div>
              <h3>Personal Favorites</h3>
              <p>Save and manage your favorite movies with local storage</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Perfect experience across all devices and screen sizes</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">🌙</div>
              <h3>Dark Mode</h3>
              <p>Toggle between light and dark themes with system preference</p>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon">⚡</div>
              <h3>PWA Ready</h3>
              <p>Installable app with offline capabilities and caching</p>
            </div>
          </div>
          
          <div class="tech-details">
            <h3>Technical Excellence</h3>
            <div class="tech-grid">
              <div class="tech-item">
                <strong>Frontend:</strong> Angular 17, TypeScript, SCSS
              </div>
              <div class="tech-item">
                <strong>State Management:</strong> RxJS BehaviorSubjects
              </div>
              <div class="tech-item">
                <strong>API:</strong> The Movie Database (TMDb)
              </div>
              <div class="tech-item">
                <strong>Testing:</strong> Jasmine, Karma, Unit Tests
              </div>
              <div class="tech-item">
                <strong>Build:</strong> Angular CLI, Webpack
              </div>
              <div class="tech-item">
                <strong>Deployment:</strong> Docker, CI/CD Pipeline
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-section {
      padding: 4rem 0;
      background: linear-gradient(135deg, rgba(229, 9, 20, 0.05) 0%, rgba(0, 212, 255, 0.05) 100%);
      margin: 3rem 0;
    }

    .about-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .about-header h2 {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 1rem;
    }

    .about-subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }

    .feature-card {
      background: var(--surface-color);
      padding: 2rem;
      border-radius: var(--border-radius);
      text-align: center;
      transition: var(--transition);
      border: 1px solid var(--border-color);

      &:hover {
        transform: translateY(-5px);
        box-shadow: var(--shadow-hover);
      }
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    .feature-card p {
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .tech-details {
      background: var(--surface-color);
      padding: 2rem;
      border-radius: var(--border-radius);
      margin-bottom: 3rem;
      border: 1px solid var(--border-color);
    }

    .tech-details h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      color: var(--text-primary);
      text-align: center;
    }

    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .tech-item {
      padding: 1rem;
      background: rgba(229, 9, 20, 0.1);
      border-radius: 8px;
      font-size: 0.875rem;
    }

    .tech-item strong {
      color: var(--primary-color);
    }

    @media (max-width: 768px) {
      .features-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .about-header h2 {
        font-size: 2rem;
      }
    }
  `]
})
export class AboutSectionComponent {}