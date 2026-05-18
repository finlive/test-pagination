# Test Technique — Catalogue Paginé

Ce projet est une solution e-commerce complète (Frontend, Backend, Base de données) mettant en œuvre une pagination côté serveur, des filtres et des tris performants.

## 🚀 Installation et Démarrage

Le projet est entièrement containerisé avec Docker.

### Prérequis
- Docker et Docker Compose
- `make` (optionnel, mais recommandé)

### Lancer le projet
Pour démarrer l'ensemble des services (Frontend, Backend, MongoDB) :
```bash
make up
# Ou via docker-compose :
docker compose up -d
```
L'application sera accessible sur :
- **Frontend :** [http://localhost:5173](http://localhost:5173)
- **Backend API :** [http://localhost:3001](http://localhost:3001)

---

## 📖 Documentation de l'API

L'API expose un endpoint principal pour récupérer les produits de manière performante.

### `GET /api/products`

Retourne une liste paginée d'articles avec les métadonnées de pagination.

| Paramètre  | Type     | Description | Défaut | Valeurs possibles |
| :--------- | :------- | :---------- | :----- | :---------------- |
| `page`     | `number` | Numéro de la page à récupérer | `1` | `1...N` |
| `limit`    | `number` | Nombre d'articles par page | `10` | `1` à `100` |
| `search`   | `string` | Recherche textuelle dans le nom (insensible à la casse) | - | - |
| `category` | `string` | Filtrer par catégorie | - | `shoes`, `clothing`, `accessories`, `bags` |
| `sort`     | `string` | Champ utilisé pour le tri | `createdAt` | `createdAt`, `price`, `name` |
| `order`    | `string` | Sens du tri | `desc` | `asc`, `desc` |

**Exemple de réponse :**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5000,
    "totalPages": 500,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

## 🛠️ Guide des Outils (Makefile)

Un `Makefile` est disponible à la racine pour simplifier les tâches courantes de développement :

### Tests et Qualité
- `make test` : Exécute l'intégralité des tests unitaires (Frontend & Backend).
- `make cy-run` : Lance les tests End-to-End avec Cypress.
- `make lint` : Vérifie la qualité du code (ESLint).
- `make type-check` : Vérifie la cohérence du typage TypeScript.

### Maintenance et Logs
- `make logs` : Affiche les logs de tous les services en temps réel.
- `make ps` : Affiche l'état des containers.
- `make reset` : Réinitialise complètement le projet (suppression des volumes et reconstruction).

### Audits de Performance
- `make lighthouse-prod` : Génère un rapport Lighthouse sur un build de production pour valider les performances.

---

## 🏗️ Architecture Technique
- **Frontend :** React 19, TypeScript, Tailwind CSS, Vitest.
- **Backend :** Node.js, Express 5, MongoDB (Pilote natif), Vitest.
- **Base de données :** MongoDB 7 (Seed de 5000 produits inclus).
