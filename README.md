# MERN Tasks — Phase 2 : Authentification et autorisation

## Objectif
Implémentation de l'authentification JWT et autorisation des utilisateurs.

## Ce qui est implémenté (cumul Phase 1 + 2)
- Modèle User avec hashage bcrypt
- Inscription sécurisée : POST /api/auth/register
- Connexion avec token JWT : POST /api/auth/login
- Middleware de protection des routes (Bearer Token)
- Association des tâches à un utilisateur

## Nouveaux endpoints
| Méthode | Route | Description |
|---|---|---|
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion |
| GET | /api/auth/me | Profil utilisateur |

## Installation
```bash
cd backend
copy .env.example .env
npm install
npm run dev
```
