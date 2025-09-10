# MongoDB Seed Script

- `init.js` can be used to seed the MongoDB database with sample quiz questions.
- Usage:

```
docker run --rm -it --network host -v $(pwd)/init.js:/init.js -e MONGO_URI=mongodb://localhost:27017/quiz mongo node /init.js
```

Or run from Node.js with the correct `MONGO_URI` environment variable.
