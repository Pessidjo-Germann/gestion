# MovieHub Gestion (React + Vite + Tailwind)

Frontend moderne et responsive pour une application de gestion de films connectée à une API Flask REST.

## Lancer le projet

```bash
npm install
npm run dev
```

### Configuration API

Créer un `.env` si besoin:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Par défaut, l'app utilise `http://127.0.0.1:8000`.

## Structure

```text
src/
  components/
    Layout.jsx
    Loader.jsx
    MovieCard.jsx
    Navbar.jsx
    SkeletonCard.jsx
    StarRating.jsx
  pages/
    AdminFormsPage.jsx
    DashboardPage.jsx
    HomePage.jsx
    MovieDetailPage.jsx
  services/
    api.js
  store/
    useAppStore.js
  utils/
    helpers.js
  App.jsx
  main.jsx
  styles.css
```

## Pages et fonctionnalités

- **Accueil**: cards films, recherche, filtres genre, tri par note/date, badge Top Rated.
- **Détail film**: infos complètes, reviews, sentiment coloré, ajout review avec analyse sentiment, note étoiles interactive, suggestions similaires.
- **Dashboard**: films notés, reviews utilisateur, moyenne personnelle, graphique Chart.js.
- **Formulaires**: création utilisateur, ajout film, review et rating avec validation frontend.

## Stack

- React + Vite
- TailwindCSS
- Axios
- Zustand (state management)
- Framer Motion
- React Hot Toast
- Chart.js
