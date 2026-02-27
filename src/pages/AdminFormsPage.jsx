import { useState } from 'react';
import toast from 'react-hot-toast';
import useAppStore from '../store/useAppStore';
import { moviesApi, ratingsApi, reviewsApi, usersApi } from '../services/api';

const initialForms = {
  user: { name: '', email: '' },
  movie: { title: '', genre: '', year: '', image_url: '' },
  review: { user_id: '', movie_id: '', content: '' },
  rating: { user_id: '', movie_id: '', score: '' },
};

function AdminFormsPage() {
  const [forms, setForms] = useState(initialForms);
  const { users, movies, loadInitialData } = useAppStore((state) => ({
    users: state.users,
    movies: state.movies,
    loadInitialData: state.loadInitialData,
  }));

  const updateForm = (form, field, value) => {
    setForms((prev) => ({ ...prev, [form]: { ...prev[form], [field]: value } }));
  };

  const submitUser = async (event) => {
    event.preventDefault();
    if (!forms.user.name || !forms.user.email.includes('@')) {
      toast.error('Nom et email valide requis.');
      return;
    }
    await usersApi.create(forms.user);
    toast.success('Utilisateur créé');
    setForms((prev) => ({ ...prev, user: initialForms.user }));
    await loadInitialData();
  };

  const submitMovie = async (event) => {
    event.preventDefault();
    if (!forms.movie.title || !forms.movie.genre || Number(forms.movie.year) < 1888) {
      toast.error('Veuillez renseigner un film valide.');
      return;
    }
    await moviesApi.create({ ...forms.movie, year: Number(forms.movie.year) });
    toast.success('Film ajouté');
    setForms((prev) => ({ ...prev, movie: initialForms.movie }));
    await loadInitialData();
  };

  const submitReview = async (event) => {
    event.preventDefault();
    if (!forms.review.user_id || !forms.review.movie_id || forms.review.content.length < 6) {
      toast.error('Review invalide');
      return;
    }
    await reviewsApi.create({
      ...forms.review,
      user_id: Number(forms.review.user_id),
      movie_id: Number(forms.review.movie_id),
    });
    toast.success('Review ajoutée');
    setForms((prev) => ({ ...prev, review: initialForms.review }));
    await loadInitialData();
  };

  const submitRating = async (event) => {
    event.preventDefault();
    const score = Number(forms.rating.score);
    if (!forms.rating.user_id || !forms.rating.movie_id || score < 1 || score > 5) {
      toast.error('Note invalide (1-5).');
      return;
    }
    await ratingsApi.create({
      ...forms.rating,
      user_id: Number(forms.rating.user_id),
      movie_id: Number(forms.rating.movie_id),
      score,
    });
    toast.success('Note ajoutée');
    setForms((prev) => ({ ...prev, rating: initialForms.rating }));
    await loadInitialData();
  };

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Formulaires d'administration</h1>
      <div className="grid gap-4 xl:grid-cols-2">
        <form onSubmit={submitUser} className="space-y-2 rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <h2 className="text-xl font-semibold text-white">Créer un utilisateur</h2>
          <input
            placeholder="Nom"
            value={forms.user.name}
            onChange={(event) => updateForm('user', 'name', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          />
          <input
            placeholder="Email"
            value={forms.user.email}
            onChange={(event) => updateForm('user', 'email', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          />
          <button className="rounded bg-brand-500 px-3 py-2 text-sm text-white">Créer</button>
        </form>

        <form onSubmit={submitMovie} className="space-y-2 rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <h2 className="text-xl font-semibold text-white">Ajouter un film</h2>
          {['title', 'genre', 'year', 'image_url'].map((field) => (
            <input
              key={field}
              placeholder={field}
              value={forms.movie[field]}
              onChange={(event) => updateForm('movie', field, event.target.value)}
              className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
            />
          ))}
          <button className="rounded bg-brand-500 px-3 py-2 text-sm text-white">Ajouter</button>
        </form>

        <form onSubmit={submitReview} className="space-y-2 rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <h2 className="text-xl font-semibold text-white">Ajouter une review</h2>
          <select
            value={forms.review.user_id}
            onChange={(event) => updateForm('review', 'user_id', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          >
            <option value="">Utilisateur</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name || user.username}
              </option>
            ))}
          </select>
          <select
            value={forms.review.movie_id}
            onChange={(event) => updateForm('review', 'movie_id', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          >
            <option value="">Film</option>
            {movies.map((movie) => (
              <option key={movie.id} value={movie.id}>
                {movie.title}
              </option>
            ))}
          </select>
          <textarea
            rows={4}
            value={forms.review.content}
            onChange={(event) => updateForm('review', 'content', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          />
          <button className="rounded bg-brand-500 px-3 py-2 text-sm text-white">Publier</button>
        </form>

        <form onSubmit={submitRating} className="space-y-2 rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <h2 className="text-xl font-semibold text-white">Ajouter une note</h2>
          <select
            value={forms.rating.user_id}
            onChange={(event) => updateForm('rating', 'user_id', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          >
            <option value="">Utilisateur</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name || user.username}
              </option>
            ))}
          </select>
          <select
            value={forms.rating.movie_id}
            onChange={(event) => updateForm('rating', 'movie_id', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          >
            <option value="">Film</option>
            {movies.map((movie) => (
              <option key={movie.id} value={movie.id}>
                {movie.title}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            max="5"
            value={forms.rating.score}
            onChange={(event) => updateForm('rating', 'score', event.target.value)}
            className="w-full rounded border border-slate-700 bg-slate-950 p-2 text-slate-200"
          />
          <button className="rounded bg-brand-500 px-3 py-2 text-sm text-white">Enregistrer</button>
        </form>
      </div>
    </section>
  );
}

export default AdminFormsPage;
