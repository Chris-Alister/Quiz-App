npm install
npm run dev
docker build -t quiz-frontend-image .
docker run -p 3000:80 quiz-frontend-image

# Quiz Frontend

This is a modern React app for a full-featured quiz platform.

- Built with React + Vite + Apollo Client
- Connects to a GraphQL backend at `/api/graphql` (proxied by Nginx)
- Features:
	- User registration, login, logout (JWT-based)
	- Take quizzes, select answers, get instant scoring
	- View your quiz attempt history
	- Admin panel to add/delete questions

## Development

```
npm install
npm run dev
```

## Production (Docker)

Build and run the Docker image:

```
docker build -t quiz-frontend-image .
docker run -p 3000:80 quiz-frontend-image
```

## Usage

- Register a new user or login with existing credentials
- Take the quiz and submit your answers
- View your previous attempts
- If your user is an admin, access the Admin panel to manage questions
