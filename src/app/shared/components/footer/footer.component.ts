import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-main">
            <div class="footer-brand">
              <h3 class="gradient-text">🎬 Movie Explorer</h3>
              <p>Discover the magic of cinema with our modern, feature-rich movie discovery platform.</p>
            </div>
            
            <div class="footer-links">
              <div class="link-group">
                <h4>Features</h4>
                <ul>
                  <li>Smart Search & Filters</li>
                  <li>Movie Details & Trailers</li>
                  <li>Personal Favorites</li>
                  <li>Dark/Light Theme</li>
                </ul>
              </div>
              
              <div class="link-group">
                <h4>Technology</h4>
                <ul>
                  <li>Angular 17</li>
                  <li>TypeScript</li>
                  <li>RxJS & SCSS</li>
                  <li>PWA Ready</li>
                </ul>
              </div>
              
              <div class="link-group">
                <h4>Data Source</h4>
                <ul>
                  <li>
                    <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">
                      The Movie Database
                    </a>
                  </li>
                  <li>Real-time API</li>
                  <li>HD Images & Trailers</li>
                  <li>Comprehensive Data</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div class="footer-bottom">
            <div class="footer-info">
              <p>&copy; 2024 Movie Explorer. Built with ❤️ using Angular.</p>
              <p class="disclaimer">This product uses the TMDb API but is not endorsed or certified by TMDb.</p>
            </div>
            
            <div class="footer-badges">
              <span class="badge">Angular 17</span>
              <span class="badge">TypeScript</span>
              <span class="badge">PWA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, var(--surface-color) 0%, rgba(26, 26, 26, 0.95) 100%);
      border-top: 1px solid var(--border-color);
      margin-top: auto;
      padding: 3rem 0 1rem;
    }

    .footer-main {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 3rem;
      margin-bottom: 2rem;
    }

    .footer-brand h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .footer-brand p {
      color: var(--text-secondary);
      line-height: 1.6;
      max-width: 300px;
    }

    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }

    .link-group h4 {
      color: var(--text-primary);
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .link-group ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .link-group li {
      margin-bottom: 0.5rem;
      color: var(--text-secondary);
      font-size: 0.875rem;
    }

    .link-group a {
      color: var(--primary-color);
      text-decoration: none;
      transition: var(--transition);

      &:hover {
        color: var(--accent-color);
      }
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 2rem;
      border-top: 1px solid var(--border-color);
    }

    .footer-info p {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
    }

    .disclaimer {
      font-size: 0.75rem !important;
      opacity: 0.7;
    }

    .footer-badges {
      display: flex;
      gap: 0.5rem;
    }

    .badge {
      background: var(--gradient-primary);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 15px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .footer-main {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .footer-links {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .footer-bottom {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }

      .footer-badges {
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent {}