# 🔑 TMDb API Key Setup

## How to Get Your TMDb API Key

1. **Visit TMDb Website**
   - Go to [https://www.themoviedb.org/](https://www.themoviedb.org/)

2. **Create Account**
   - Click "Sign Up" and create a free account
   - Verify your email address

3. **Request API Key**
   - Go to your account settings: [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
   - Click "Request an API Key"
   - Choose "Developer" option
   - Fill out the form with your application details:
     - Application Name: "Movie Explorer"
     - Application URL: "http://localhost:4200" (for development)
     - Application Summary: "A movie discovery web application"

4. **Get Your API Key**
   - Once approved, you'll get an API key (32-character string)
   - Example format: `1234567890abcdef1234567890abcdef`

## Configure the Application

Replace the placeholder API key in these files:

### Development Environment
File: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  tmdbApiKey: 'YOUR_ACTUAL_API_KEY_HERE', // Replace this
  tmdbBaseUrl: 'https://api.themoviedb.org/3',
  tmdbImageBaseUrl: 'https://image.tmdb.org/t/p'
};
```

### Production Environment
File: `src/environments/environment.prod.ts`
```typescript
export const environment = {
  production: true,
  tmdbApiKey: 'YOUR_ACTUAL_API_KEY_HERE', // Replace this
  tmdbBaseUrl: 'https://api.themoviedb.org/3',
  tmdbImageBaseUrl: 'https://image.tmdb.org/t/p'
};
```

## Test Your API Key

You can test your API key by visiting this URL in your browser:
```
https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY_HERE
```

If it works, you'll see a JSON response with popular movies.

## Start the Application

After configuring your API key:
```bash
npm start
```

The application will be available at `http://localhost:4200`