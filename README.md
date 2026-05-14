# Cahier des charges — Test technique

## 1. Contexte

L’entreprise est une **plateforme e‑commerce** (mode, accessoires, etc.) avec un **gros catalogue**. Aujourd’hui, le site charge **tout le catalogue d’un coup** : temps de chargement élevé, charge inutile côté navigateur et risque de mauvaise expérience utilisateur.

**Objectif du test :** concevoir une solution **paginée côté serveur**, avec **filtres** et **tris**, une gestion des erreurs, et une stack imposée.

---

## 2. Problème à résoudre


| Axes                        | Description                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Performance**             | Ne plus renvoyer ni afficher l’intégralité des articles en une seule requête / un seul rendu.                     |
| **Fonctionnalité**          | Permettre la navigation dans le catalogue (pagination **ou** scroll infini **ou** équivalent — libre choix d’UX). |
| **Recherche / exploration** | **Filtrer** (ex. par catégorie) et **trier** (ex. prix croissant / décroissant).                                  |
| **Fiabilité**               | Pas de crash en cas de paramètres invalides, réseau instable ou réponse vide.                                     |


---

## 3. Périmètre fonctionnel


| Exigence       | Détail                                                                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pagination** | Stratégie au choix (pages numérotées, « charger plus », scroll infini…) **à condition** que les données soient chargées **par blocs** depuis le backend. |
| **Filtres**    | Au minimum un filtre pertinent sur le catalogue (ex. catégorie) ; possibilité d’en ajouter d’autres si le temps le permet.                               |
| **Tris**       | Au minimum un tri sur un champ numérique ou textuel (ex. **prix** asc / desc).                                                                           |


---

## 4. Contraintes techniques (obligatoires)


| Couche              | Technologie                             |
| ------------------- | --------------------------------------- |
| **Frontend**        | **React** (JavaScript ou TypeScript)    |
| **Backend**         | **Node.js** avec **Express** (JS ou TS) |
| **Base de données** | **MongoDB** — **sans Mongoose**         |


Le reste (outillage, structure des dossiers, librairies UI) est laissé au candidat, dans la mesure où les exigences ci-dessus sont respectées.

---

## 5. Livrables attendus

- API REST (ou équivalent **documenté**) exposant une **liste d’articles paginée**, avec paramètres documentés : `page`, `limit`, filtres, etc..
- Frontend connecté à cette API, avec l’UX de pagination / chargement choisie.
- Gestion des cas limites : valeurs de pagination invalides, liste vide, erreur serveur, etc...

---

## 6. Hors périmètre / libertés

- **Design graphique :** libre (sobriété suffisante pour un test).
- **Modalité d’interaction** (boutons vs scroll infini, etc.) : libre, tant que le chargement reste **incrémental côté serveur**.
---

## 7. API Documentation

### Base URL
```
http://localhost:3001/api
```

### Get Products (Paginated)

**Endpoint:**
```
GET /api/products
```

**Query Parameters:**

| Parameter | Type | Required | Default | Valid Values | Description |
|-----------|------|----------|---------|--------------|-------------|
| `page` | Integer | No | 1 | >= 1 | Page number |
| `limit` | Integer | No | 10 | 1-100 | Products per page |
| `category` | String | No | empty | shoes, clothing, accessories, bags | Filter by product category |
| `sort` | String | No | createdAt | createdAt, price, name | Sort field |
| `order` | String | No | desc | asc, desc | Sort direction |

**Example Requests:**

Basic pagination:
```
GET http://localhost:3001/api/products?page=1&limit=10
```

With filters:
```
GET http://localhost:3001/api/products?page=1&limit=10&category=shoes
```

With sorting:
```
GET http://localhost:3001/api/products?page=1&limit=10&sort=price&order=asc
```

Combined:
```
GET http://localhost:3001/api/products?page=1&limit=10&category=clothing&sort=price&order=desc
```

**Success Response (200 OK):**
```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Classic Sneakers Urban Bold",
      "description": "A bold sneaker (coton bio). Ideal pour la ville.",
      "price": 49.99,
      "category": "shoes",
      "stock": 42,
      "createdAt": "2025-10-20T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5000,
    "pages": 500
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Invalid page number. Must be >= 1"
}
```

**Error Response (500 Server Error):**
```json
{
  "error": "Database error"
}
```

**Validation Rules:**
- `page` must be >= 1
- `limit` must be between 1 and 100
- `category` must be one of: shoes, clothing, accessories, bags (or empty to fetch all)
- `sort` must be one of: createdAt, price, name
- `order` must be: asc or desc

---

## 8. Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 16+ (optional, for running locally without Docker)

### Quick Start with Docker

1. **Start the application:**
```bash
docker-compose up
```

This will:
- Start MongoDB on port 27018
- Seed the database with 5,000 products
- Start backend API on http://localhost:3001
- Start frontend on http://localhost:5173

Wait 5-10 seconds for all services to initialize.

2. **Open in browser:**
```
http://localhost:5173
```

3. **Test the API directly (optional):**
```bash
curl "http://localhost:3001/api/products?page=1&limit=10"
```

### Running Tests

**Import the test collection into Postman:**

1. Open Postman
2. Click "Import" → "Upload Files"
3. Select `postman-collection.json` from project root
4. Click "Import"
5. Run the collection tests

Or run all tests with CLI:
```bash
# If you have Postman CLI installed
postman collection run postman-collection.json
```

### Manual Testing Checklist

**✅ Pagination:**
- [ ] Load page 1: `?page=1&limit=10` → Returns 10 products
- [ ] Load page 2: `?page=2&limit=10` → Returns different 10 products
- [ ] Load last page: `?page=500&limit=10` → Returns remaining products

**✅ Filtering:**
- [ ] Filter shoes: `?category=shoes` → Only shoes returned
- [ ] Filter clothing: `?category=clothing` → Only clothing returned
- [ ] Invalid filter: `?category=invalid` → Error 400

**✅ Sorting:**
- [ ] Sort by price ascending: `?sort=price&order=asc` → Lowest to highest
- [ ] Sort by price descending: `?sort=price&order=desc` → Highest to lowest
- [ ] Sort by name: `?sort=name&order=asc` → A-Z alphabetically

**✅ Validation (Error Cases):**
- [ ] Invalid page: `?page=0` → Error 400
- [ ] Invalid page: `?page=-5` → Error 400
- [ ] Invalid limit: `?limit=0` → Error 400
- [ ] Invalid limit: `?limit=500` → Error 400
- [ ] Invalid sort: `?sort=invalid` → Error 400
- [ ] Invalid order: `?order=invalid` → Error 400

**✅ Frontend UI:**
- [ ] Products display in grid
- [ ] Pagination buttons work
- [ ] Previous button disabled on page 1
- [ ] Next button disabled on last page
- [ ] Category filter works
- [ ] Sort dropdown changes results
- [ ] Order dropdown affects sorting
- [ ] Loading spinner appears during fetch
- [ ] Error message appears on API failure
- [ ] Empty state displays when no results
