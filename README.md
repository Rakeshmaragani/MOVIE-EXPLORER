# 🎬 Movie Explorer

A modern, responsive Angular web application for discovering and exploring movies using The Movie Database (TMDb) API. Built with Angular 17, TypeScript, and SCSS with a focus on performance, accessibility, and user experience.

![Movie Explorer Screenshot](./screenshots/home-page.png)

## ✨ Features

### Core Functionality
- **Movie Discovery**: Browse popular and trending movies with beautiful card layouts
- **Advanced Search**: Real-time search with debounced input for optimal performance
- **Smart Filtering**: Filter by genre (multi-select), rating range, release year, and sort options
- **Detailed Movie Pages**: Comprehensive movie information including cast, crew, trailers, and similar movies
- **Favorites System**: Save and manage your favorite movies with localStorage persistence
- **Responsive Design**: Mobile-first approach with seamless experience across all devices

### Technical Features
- **Progressive Web App (PWA)**: Installable app with offline capabilities
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Lazy Loading**: Route-level code splitting for optimal performance
- **Image Optimization**: Responsive images with lazy loading and fallbacks
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Error Handling**: Graceful error handling with retry mechanisms
- **Loading States**: Global and component-level loading indicators

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- TMDb API key (free registration required)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get your TMDb API key**
   - Visit [The Movie Database](https://www.themoviedb.org/)
   - Create a free account
   - Go to Settings > API
   - Request an API key (choose "Developer" option)
   - Copy your API key

4. **Configure environment**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit src/environments/environment.ts and src/environments/environment.prod.ts
   # Replace 'YOUR_TMDB_API_KEY_HERE' with your actual API key
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:4200`

## 🛠️ Available Scripts

```bash
# Development
npm start                 # Start development server
npm run build            # Build for production
npm run build:prod       # Build with production optimizations

# Testing
npm test                 # Run unit tests
npm run test:ci          # Run tests in CI mode
npm run e2e              # Run end-to-end tests

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting

# Docker
docker build -t movie-explorer .
docker run -p 80:80 movie-explorer
```

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                    # Core services and utilities
│   │   ├── services/           # TMDb, Loading, Theme, Favorites services
│   │   ├── interceptors/       # HTTP interceptors
│   │   └── interfaces/         # TypeScript interfaces
│   ├── shared/                 # Shared components
│   │   └── components/         # Reusable UI components
│   ├── features/               # Feature modules
│   │   └── movies/            # Movies feature
│   │       ├── components/     # Feature-specific components
│   │       └── pages/         # Route components
│   └── app.component.ts       # Root component
├── environments/              # Environment configurations
├── assets/                   # Static assets
└── styles.scss              # Global styles
```

## 🎯 Key Components

### Services
- **TmdbService**: Handles all TMDb API interactions with RxJS state management
- **FavoritesService**: Manages user favorites with localStorage persistence
- **ThemeService**: Handles dark/light theme switching
- **LoadingService**: Global loading state management

### Components
- **MovieCardComponent**: Reusable movie card with poster, info, and actions
- **FiltersSidebarComponent**: Advanced filtering with genre, rating, year, and sort
- **TrailerModalComponent**: YouTube trailer player with accessibility features
- **PaginationComponent**: Accessible pagination with ellipsis for large datasets

### Pages
- **MovieListComponent**: Main discovery page with search and filters
- **MovieDetailsComponent**: Detailed movie information with cast and similar movies
- **FavoritesComponent**: User's saved favorite movies

## 🔧 Configuration

### Environment Variables
Update `src/environments/environment.ts` and `src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: false, // true for production
  tmdbApiKey: 'your_actual_api_key_here',
  tmdbBaseUrl: 'https://api.themoviedb.org/3',
  tmdbImageBaseUrl: 'https://image.tmdb.org/t/p'
};
```

### API Key Security
- **Development**: API key is included in the client bundle
- **Production**: Consider using a backend proxy to hide the API key
- **Alternative**: Use environment variables in your deployment platform

## 🚀 Deployment

### Netlify (Recommended)
1. Build the project: `npm run build:prod`
2. Deploy the `dist/movie-explorer` folder to Netlify
3. Set environment variables in Netlify dashboard
4. Configure redirects for Angular routing

### Vercel
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build:prod`
3. Set output directory: `dist/movie-explorer`
4. Add environment variables in Vercel dashboard

### Docker
```bash
# Build image
docker build -t movie-explorer .

# Run container
docker run -p 80:80 movie-explorer
```

### Manual Deployment
1. Run `npm run build:prod`
2. Upload contents of `dist/movie-explorer` to your web server
3. Configure server for Angular routing (redirect all routes to index.html)

## 🧪 Testing

### Unit Tests
```bash
npm test                 # Interactive mode
npm run test:ci          # CI mode with coverage
```

### E2E Tests
```bash
npm run e2e              # Run Cypress/Playwright tests
```

### Test Coverage
- Core services: 90%+ coverage
- Components: Key functionality tested
- Integration tests for critical user flows

## 📱 Progressive Web App

The app includes PWA features:
- **Installable**: Add to home screen on mobile/desktop
- **Offline Support**: Basic offline functionality with service worker
- **Caching**: API responses and images cached for performance
- **Background Sync**: Favorites sync when connection restored

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**: Proper contrast ratios and semantic HTML
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Screen Reader Support**: ARIA labels and live regions
- **Focus Management**: Visible focus indicators and logical tab order
- **Responsive Text**: Scales properly with browser zoom

## 🎨 Theming

The app supports both light and dark themes:
- **Auto-detection**: Respects system preference
- **Manual Toggle**: Theme switcher in header
- **Persistence**: Theme choice saved in localStorage
- **CSS Variables**: Easy customization of colors and spacing

## 🔄 State Management

Uses RxJS BehaviorSubjects for state management:
- **Search State**: Query, filters, and pagination
- **Loading State**: Global loading indicators
- **Theme State**: Current theme preference
- **Favorites State**: User's favorite movies

## 📊 Performance Optimizations

- **Lazy Loading**: Route-level code splitting
- **OnPush Change Detection**: Optimized component updates
- **TrackBy Functions**: Efficient list rendering
- **Image Optimization**: Responsive images with lazy loading
- **HTTP Caching**: API response caching with service worker
- **Bundle Optimization**: Tree shaking and minification

## 🐛 Error Handling

- **HTTP Interceptors**: Automatic retry for transient failures
- **User-Friendly Messages**: Clear error messages for users
- **Fallback Images**: Graceful handling of missing images
- **Rate Limit Handling**: Proper handling of API rate limits
- **Network Errors**: Offline detection and messaging

## 🎬 Demo Checklist for Interviews

When demonstrating the app, highlight these features:

### Core Functionality (2-3 minutes)
- [ ] **Search**: Type in search bar, show debounced results
- [ ] **Filters**: Apply genre, rating, and year filters
- [ ] **Sorting**: Change sort order (popularity, date, rating)
- [ ] **Pagination**: Navigate through multiple pages
- [ ] **Movie Details**: Click on a movie to see full details
- [ ] **Trailer**: Play a movie trailer in the modal
- [ ] **Favorites**: Add/remove movies from favorites

### Technical Features (2-3 minutes)
- [ ] **Responsive Design**: Resize browser to show mobile layout
- [ ] **Dark Mode**: Toggle between light and dark themes
- [ ] **Loading States**: Show loading spinners during API calls
- [ ] **Error Handling**: Demonstrate graceful error handling
- [ ] **PWA**: Show install prompt and offline capabilities
- [ ] **Accessibility**: Navigate using keyboard only

### Code Quality (1-2 minutes)
- [ ] **Architecture**: Explain modular structure and lazy loading
- [ ] **Testing**: Show test coverage and run tests
- [ ] **Performance**: Highlight optimization techniques
- [ ] **Best Practices**: Discuss TypeScript, RxJS, and Angular patterns

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **The Movie Database (TMDb)**: For providing the comprehensive movie API
- **Angular Team**: For the excellent framework and tooling
- **Community**: For the open-source libraries and inspiration

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](../../issues) page for existing solutions
2. Create a new issue with detailed information
3. Include browser version, Node.js version, and error messages

---

**Built with ❤️ using Angular, TypeScript, and The Movie Database API**