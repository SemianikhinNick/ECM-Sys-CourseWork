# Document Management System

Система документооборота с клиент-серверной архитектурой.

## Технологический стек

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose

### Frontend
- React
- CSS

## Установка

### Серверная часть

1. Клонируйте репозиторий:
```
git clone <url-репозитория>
cd <название-папки>
```

2. Установите зависимости:
```
npm install
```

3. Создайте файл `.env` на основе `.env.example`:
```
cp .env.example .env
```

4. Заполните `.env` своими данными:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
```

5. Запустите сервер:
```
npm start
```

### Клиентская часть

1. Перейдите в папку client (из корня проекта):
```
cd client
```

2. Установите зависимости:
```
npm install
```

3. Запустите клиент:
```
npm start
```