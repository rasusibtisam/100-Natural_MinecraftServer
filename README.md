# Natural Market (React + Node.js)

Демо-проект интернет-магазина на стеке React + Node.js.

## Структура
- `client/` — фронтенд (React + Vite)
- `server/` — бэкенд (Node.js + Express)

## Быстрый старт

### 1. Установка зависимостей

```bash
cd server
npm install

cd ../client
npm install
```

### 2. Запуск

В одном терминале:

```bash
cd server
npm run dev
```

Во втором терминале:

```bash
cd client
npm run dev
```

Клиент будет доступен на `http://localhost:5173`, API — на `http://localhost:3001`.

## API

- `GET /api/products` — список товаров
- `GET /api/cart` — текущее состояние корзины
- `POST /api/cart` — добавление товара (`{ "productId": "..." }`)
- `DELETE /api/cart` — очистка корзины
