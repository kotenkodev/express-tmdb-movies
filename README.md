# Movie Site Application

A full-stack movie database application built with Node.js and Express, featuring a MongoDB backend. It can also be configured to fetch data directly from the official [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api).

---

## Project Structure

- `server/`: The backend API server.
- `client/`: The frontend application.
- `docker-compose.yaml`: Orchestrates the MongoDB database and initialization.

## Features

- **Movie Discovery:** View popular and top-rated movies.
- **Detailed Information:** Access comprehensive details for each movie.
- **Search:** Search for movies or people involved in movie production.
- **Database-Driven:** Fully integrated with MongoDB using Mongoose.
- **Dockerized Setup:** Easy database setup using Docker Compose.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for the database)

## Getting Started

### 1. Database Setup

The project uses MongoDB. You can start the database using Docker Compose:

```bash
docker-compose up -d
```

This will:

- Start a MongoDB container.
- Run `init-db.sh` to restore movie data from the `server/mongoData` directory into the `movieSite` database.

### 2. Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not present) and configure your variables:
   ```env
   API_KEY=123456789
   MONGODB_URI=mongodb://127.0.0.1:27017/movieSite
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The API will be available at `http://127.0.0.1:8000`.

### 3. Frontend Setup

1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not present) and configure your variables:

   **Option A: Local Backend (Recommended)**

   ```env
   API_KEY=123456789
   API_BASE_URL=http://127.0.0.1:8000
   ```

   **Option B: External TMDB API**

   ```env
   API_KEY=YOUR_TMDB_API_KEY
   API_BASE_URL=http://api.themoviedb.org/3
   ```

4. Start the application:
   ```bash
   npm start
   ```
   The application will be available at `http://localhost:3000`.

## API Endpoints

### Movies

- `GET /movie/now_playing`: Get popular movies (sorted by popularity score).
- `GET /movie/top_rated`: Get top-rated movies.
- `GET /movie/:movieId`: Get details for a specific movie.
- `POST /movie/:movieId/rating`: Rate a movie (requires `application/json`).
- `DELETE /movie/:movieId/rating`: Delete a movie rating.

### Search

- `GET /search/movie?query=SEARCH_TERM`: Search for movies.
- `GET /search/person?query=SEARCH_TERM`: Search for people.

_Note: All API requests (except the root documentation) require an `api_key` query parameter._

## Development

- **Models:** Database schemas are defined in `server/models/`.
- **Routes:** API logic is located in `server/routes/`.
- **Data:** Initial movie data is stored as BSON files in `server/mongoData/`.
