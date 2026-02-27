import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import useAppStore from '../store/useAppStore';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function DashboardPage() {
  const { users, moviesRatedByUser, reviewsByUser, userAverageRating, ratings } = useAppStore((state) => ({
    users: state.users,
    moviesRatedByUser: state.moviesRatedByUser,
    reviewsByUser: state.reviewsByUser,
    userAverageRating: state.userAverageRating,
    ratings: state.ratings,
  }));

  const selectedUser = users[0];

  if (!selectedUser) {
    return <p className="text-slate-200">Ajoutez un utilisateur pour afficher le dashboard.</p>;
  }

  const ratedMovies = moviesRatedByUser(selectedUser.id);
  const userReviews = reviewsByUser(selectedUser.id);
  const average = userAverageRating(selectedUser.id);

  const chartData = {
    labels: ratedMovies.map((movie) => movie.title),
    datasets: [
      {
        label: 'Notes',
        data: ratedMovies.map((movie) => {
          const found = ratings.find(
            (rating) => Number(rating.movie_id) === Number(movie.id) && Number(rating.user_id) === Number(selectedUser.id)
          );
          return Number(found?.score || found?.rating || 0);
        }),
        backgroundColor: '#e11d48',
      },
    ],
  };

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Dashboard de {selectedUser.name || selectedUser.username}</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <p className="text-sm text-slate-400">Films notés</p>
          <p className="text-3xl font-bold text-white">{ratedMovies.length}</p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <p className="text-sm text-slate-400">Reviews écrites</p>
          <p className="text-3xl font-bold text-white">{userReviews.length}</p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
          <p className="text-sm text-slate-400">Moyenne perso</p>
          <p className="text-3xl font-bold text-amber-300">{average.toFixed(1)}</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
        <h2 className="mb-4 text-xl font-semibold text-white">Statistiques de notes</h2>
        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
        <h2 className="mb-2 text-xl font-semibold text-white">Reviews utilisateur</h2>
        <ul className="space-y-2">
          {userReviews.map((review) => (
            <li key={review.id} className="rounded border border-slate-700 p-3 text-slate-200">
              {review.content}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default DashboardPage;
