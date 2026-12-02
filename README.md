![PHP](https://img.shields.io/badge/PHP-8.3-blue)
![Laravel](https://img.shields.io/badge/Laravel-13-red)
![SQLite](https://img.shields.io/badge/SQLite-database-lightgrey)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![TanStack Router](https://img.shields.io/badge/TanStack-Router-orange)
![Zustand](https://img.shields.io/badge/Zustand-state-brown)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![Vite](https://img.shields.io/badge/Vite-build-purple)

# Akinator - Full Stack

## 📖 Description

Akinator is a full stack character guessing game. The player thinks of a character and answers questions with **yes**, **no** or **unknown**.

The backend scores every known character against the answers, asks the most useful question next and guesses when it is confident enough. If the guess is wrong, the player can give up and teach the game a new character using the answers from that match.

The project ships with seeded questions and characters so it works right after the setup.

## 🏗️ Project Structure

├─ backend/   --> Laravel REST API <br>
├─ frontend/  --> React web application <br>
└─ README.md  --> Project documentation

## 🚀 Technologies

### 🖥️ Backend

- 🐘 PHP 8.3
- 🌱 Laravel 13
- 🔐 Laravel Sanctum
- 🗄️ SQLite
- 🧪 PHPUnit
- 🌐 CORS for the frontend origin

### 🌐 Frontend

- ⚛️ React 19
- 🟦 TypeScript
- 🧭 TanStack Router
- 🐻 Zustand
- 🎨 Tailwind CSS v4
- ⚡ Vite + Bun

## 🎯 Features

- 🎮 Complete game flow with yes, no and unknown answers
- 📊 Confidence-based guess with alternative suggestions
- 🙅 Give-up flow with suggested characters
- 🔎 Character list with search by name or series
- 📄 Character details with known answers
- 🧠 Learn a new character from the answers of the current match
- 🌱 Seeded questions and characters
- 📱 Responsive dark interface

## 🔌 API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/questions` | List the available questions |
| `POST` | `/api/games` | Start a new game |
| `GET` | `/api/games/{id}` | Get the current game state |
| `POST` | `/api/games/{id}/answers` | Answer the current question |
| `POST` | `/api/games/{id}/guesses/{characterId}` | Accept or reject a guess |
| `POST` | `/api/games/{id}/give-up` | Give up and reveal suggestions |
| `GET` | `/api/characters` | List or search characters |
| `GET` | `/api/characters/{id}` | Get a character with its answers |
| `POST` | `/api/characters` | Add a new character |

## ⚙ Prerequisites

- 🐘 PHP 8.3 or newer
- 📦 Composer
- 🥟 Bun (or npm)
- 🗄️ SQLite (bundled with PHP)

## ⚡ Steps to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Dionclei-Pereira/akinator.git
cd akinator
```

### 2. Set up the backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

The API runs at `http://localhost:8000/api`.

### 3. Set up the frontend

```bash
cd frontend
bun install
cp .env.example .env
bun run dev
```

The web app runs at `http://localhost:5173`.

## 🧪 Tests

```bash
cd backend
php artisan test
```

## 📜 Author

**Dionclei de Souza Pereira**

[Linkedin](https://www.linkedin.com/in/dionclei-de-souza-pereira-07287726b/)

⭐️ If you like this project, give it a star!
