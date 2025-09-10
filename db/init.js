// Optional MongoDB seed script for quiz questions
const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/quiz';
const client = new MongoClient(uri);

async function seed() {
  try {
    await client.connect();
    const db = client.db();
    const questions = db.collection('questions');
    await questions.insertMany([
      { question: 'What is 2+2?', options: ['3', '4', '5'], answer: '4' },
      { question: 'Capital of France?', options: ['Paris', 'London', 'Berlin'], answer: 'Paris' }
    ]);
    console.log('Seeded questions!');
  } finally {
    await client.close();
  }
}
seed();
