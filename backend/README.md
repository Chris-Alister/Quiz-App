# Quiz Backend

- Node.js + Express + Apollo Server + Mongoose
- GraphQL endpoint at `/graphql`

## Development

```
npm install
npm start
```

## Environment Variables

- `MONGO_URI` (default: mongodb://localhost:27017/quiz)
- `PORT` (default: 4000)

## Production (Docker)

Build and run the Docker image:

```
docker build -t quiz-backend-image .
docker run -p 4000:4000 --env MONGO_URI=mongodb://host.docker.internal:27017/quiz quiz-backend-image
```
