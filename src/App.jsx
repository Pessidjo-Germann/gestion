import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import DashboardPage from './pages/DashboardPage';
import AdminFormsPage from './pages/AdminFormsPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies/:id" element={<MovieDetailPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/forms" element={<AdminFormsPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
