# 🚀 Deployment Guide

This guide covers multiple deployment options for the Movie Explorer application.

## 📋 Pre-deployment Checklist

- [ ] TMDb API key configured in environment files
- [ ] Application builds successfully (`npm run build:prod`)
- [ ] All tests pass (`npm run test:ci`)
- [ ] Code is linted and formatted (`npm run lint && npm run format:check`)

## 🌐 Netlify Deployment (Recommended)

### Option 1: Drag and Drop
1. Build the application:
   ```bash
   npm run build:prod
   ```
2. Go to [Netlify](https://netlify.com) and drag the `dist/movie-explorer` folder
3. Configure redirects by adding `_redirects` file in `dist/movie-explorer`:
   ```
   /*    /index.html   200
   ```

### Option 2: Git Integration
1. Push your code to GitHub/GitLab
2. Connect repository to Netlify
3. Configure build settings:
   - **Build command**: `npm run build:prod`
   - **Publish directory**: `dist/movie-explorer`
4. Add environment variables in Netlify dashboard:
   - `TMDB_API_KEY`: Your TMDb API key

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=dist/movie-explorer
```

## ▲ Vercel Deployment

### Option 1: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Option 2: Git Integration
1. Push code to GitHub
2. Import project in Vercel dashboard
3. Configure:
   - **Framework Preset**: Angular
   - **Build Command**: `npm run build:prod`
   - **Output Directory**: `dist/movie-explorer`
4. Add environment variables:
   - `TMDB_API_KEY`: Your TMDb API key

## 🐳 Docker Deployment

### Build and Run Locally
```bash
# Build image
docker build -t movie-explorer .

# Run container
docker run -p 80:80 movie-explorer
```

### Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  movie-explorer:
    build: .
    ports:
      - "80:80"
    environment:
      - TMDB_API_KEY=${TMDB_API_KEY}
```

Run with:
```bash
docker-compose up -d
```

### Deploy to Docker Hub
```bash
# Tag image
docker tag movie-explorer your-username/movie-explorer:latest

# Push to Docker Hub
docker push your-username/movie-explorer:latest
```

## ☁️ AWS Deployment

### AWS S3 + CloudFront
1. Create S3 bucket with static website hosting
2. Build and upload files:
   ```bash
   npm run build:prod
   aws s3 sync dist/movie-explorer/ s3://your-bucket-name --delete
   ```
3. Create CloudFront distribution
4. Configure error pages for Angular routing

### AWS Amplify
1. Connect GitHub repository
2. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build:prod
     artifacts:
       baseDirectory: dist/movie-explorer
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

## 🔧 Environment Configuration

### Production Environment Variables
Update `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  tmdbApiKey: process.env['TMDB_API_KEY'] || 'your_api_key_here',
  tmdbBaseUrl: 'https://api.themoviedb.org/3',
  tmdbImageBaseUrl: 'https://image.tmdb.org/t/p'
};
```

### Build-time Environment Variables
For build-time injection, modify `angular.json`:
```json
{
  "configurations": {
    "production": {
      "fileReplacements": [
        {
          "replace": "src/environments/environment.ts",
          "with": "src/environments/environment.prod.ts"
        }
      ]
    }
  }
}
```

## 🔒 Security Considerations

### API Key Protection
**Client-side (Current Implementation)**:
- API key is included in the bundle
- Suitable for demo/portfolio projects
- TMDb allows client-side usage

**Server-side Proxy (Recommended for Production)**:
```typescript
// Create a backend API proxy
app.get('/api/movies/*', (req, res) => {
  const tmdbUrl = `https://api.themoviedb.org/3${req.path}?api_key=${process.env.TMDB_API_KEY}`;
  // Forward request to TMDb
});
```

### Content Security Policy
Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               img-src 'self' https://image.tmdb.org; 
               connect-src 'self' https://api.themoviedb.org;
               frame-src https://www.youtube.com;">
```

## 📊 Performance Optimization

### Build Optimizations
```bash
# Analyze bundle size
npm install -g webpack-bundle-analyzer
ng build --stats-json
npx webpack-bundle-analyzer dist/movie-explorer/stats.json
```

### CDN Configuration
Configure your CDN to cache static assets:
- **HTML files**: No cache or short cache (1 hour)
- **JS/CSS files**: Long cache (1 year) - Angular adds hashes
- **Images**: Medium cache (1 week)

### Compression
Enable gzip/brotli compression on your server:
```nginx
# Nginx configuration
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

## 🔍 Monitoring and Analytics

### Error Tracking
Add error tracking service:
```typescript
// In app.config.ts
import * as Sentry from '@sentry/angular';

Sentry.init({
  dsn: 'your-sentry-dsn'
});
```

### Analytics
Add Google Analytics:
```typescript
// Install: npm install gtag
import { gtag } from 'ga-gtag';

gtag('config', 'GA_MEASUREMENT_ID');
```

## 🚨 Troubleshooting

### Common Issues

**Build Fails**:
- Check Node.js version (18+ required)
- Clear node_modules and reinstall
- Check for TypeScript errors

**Routing Issues**:
- Ensure server redirects all routes to index.html
- Check base href in index.html

**API Issues**:
- Verify API key is correct
- Check CORS settings
- Monitor rate limits

**Performance Issues**:
- Enable compression
- Optimize images
- Use CDN for static assets

### Health Checks
Add health check endpoint:
```typescript
// In your server
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});
```

## 📈 Scaling Considerations

### Horizontal Scaling
- Use load balancer for multiple instances
- Implement session affinity if needed
- Consider serverless deployment (Vercel Functions)

### Caching Strategy
- **Browser Cache**: Static assets with long expiry
- **CDN Cache**: Global content distribution
- **API Cache**: Cache TMDb responses (respect rate limits)

### Database Considerations
For user features (favorites, reviews):
- Add backend API with database
- Implement user authentication
- Consider serverless database (Supabase, Firebase)

---

**Need help with deployment? Check the troubleshooting section or create an issue in the repository.**