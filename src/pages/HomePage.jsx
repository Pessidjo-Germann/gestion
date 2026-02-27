import { useMemo, useState } from 'react';
import useAppStore from '../store/useAppStore';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import SkeletonCard from '../components/SkeletonCard';

function HomePage() {
  const { movies, loading, movieAverageRating } = useAppStore((state) => ({
    movies: state.movies,
    loading: state.loading,
    movieAverageRating: state.movieAverageRating,
  }));

  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const genres = useMemo(() => ['all', ...new Set(movies.map((movie) => movie.genre).filter(Boolean))], [movies]);

  const filteredMovies = useMemo(() => {
    return [...movies]
      .filter((movie) => (genre === 'all' ? true : movie.genre === genre))
      .filter((movie) => movie.title?.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === 'date') return Number(b.year) - Number(a.year);
        return movieAverageRating(b.id) - movieAverageRating(a.id);
      });
  }, [genre, search, sortBy, movies, movieAverageRating]);

  if (loading && !movies.length) {
    return (
      <section className="space-y-4">
        <Loader />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-700 bg-slate-900/40 p-4 shadow-glow">
        <h1 className="text-3xl font-bold text-white">Catalogue de films</h1>
        <p className="mt-2 text-slate-300">Inspiré Netflix / IMDb avec filtres dynamiques.</p>
      </div>

      <div className="grid gap-3 rounded-xl border border-slate-700 bg-slate-900/50 p-3 md:grid-cols-3">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un film..."
          className="rounded border border-slate-700 bg-slate-950 px-3 py-2 text-slate-200"
        />
        <select
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          className="rounded border border-slate-700 bg-slate-950 px-3 py-2 text-slate-200"
        >
          {genres.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded border border-slate-700 bg-slate-950 px-3 py-2 text-slate-200"
        >
          <option value="rating">Trier par note</option>
          <option value="date">Trier par date</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} averageRating={movieAverageRating(movie.id)} />
        ))}
      </div>
    </section>
  );
}

export default HomePage;
