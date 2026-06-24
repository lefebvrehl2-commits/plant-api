# 🌱 Plant API – Projet Node.js + MySQL

Ce projet est une API REST permettant de gérer des plantes et leurs catégories.  
Elle a été développée en Node.js avec Express et utilise MySQL/MariaDB comme base de données.

---

## 🚀 Fonctionnalités

### 🌿 Plantes
- **GET /plants**  
  Récupère toutes les plantes avec leur catégorie (jointure SQL).

- **GET /plants/:id**  
  Récupère une plante spécifique.

- **POST /plants**  
  Ajoute une nouvelle plante (avec `category_id` obligatoire).

- **DELETE /plants/:id**  
  Supprime une plante.

### 🗂️ Catégories
- **GET /categories**  
  Récupère toutes les catégories.

- **GET /categories/:id/plants**  
  Récupère toutes les plantes appartenant à une catégorie donnée.  
  → Retourne **404** si la catégorie n’existe pas.

---

## 🛠️ Technologies utilisées

- Node.js  
- Express  
- Knex.js  
- MySQL / MariaDB  
- CORS

---

## 📦 Installation

### 1. Cloner le projet
```bash
git clone https://github.com/<ton-repo>
cd plant-api
