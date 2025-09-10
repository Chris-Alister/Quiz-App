
import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Question from './models/Question.js';
import Attempt from './models/Attempt.js';
import { signToken, verifyToken } from './utils/auth.js';
dotenv.config();

const typeDefs = `#graphql
  type User {
    id: ID!
    username: String!
    isAdmin: Boolean!
  }
  type Question {
    id: ID!
    question: String!
    options: [String!]!
    answer: String!
  }
  type Attempt {
    id: ID!
    user: User!
    answers: [String!]!
    score: Int!
    createdAt: String!
  }
  type Query {
    me: User
    getQuestions: [Question!]!
    getAttempts: [Attempt!]!
  }
  type Mutation {
    registerUser(username: String!, password: String!): String
    loginUser(username: String!, password: String!): String
    submitQuiz(answers: [String!]!): Attempt
    addQuestion(question: String!, options: [String!]!, answer: String!): Question
    deleteQuestion(id: ID!): Boolean
  }
`;

const resolvers = {
  Query: {
    me: async (_, __, { user }) => user ? await User.findById(user.id) : null,
    getQuestions: async () => await Question.find(),
    getAttempts: async (_, __, { user }) => {
      if (!user) throw new Error('Not authenticated');
      return Attempt.find({ user: user.id }).populate('user');
    },
  },
  Mutation: {
    registerUser: async (_, { username, password }) => {
      const exists = await User.findOne({ username });
      if (exists) throw new Error('Username taken');
      const hash = await bcrypt.hash(password, 10);
      const user = await User.create({ username, password: hash });
      return signToken(user);
    },
    loginUser: async (_, { username, password }) => {
      const user = await User.findOne({ username });
      if (!user) throw new Error('Invalid credentials');
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error('Invalid credentials');
      return signToken(user);
    },
    submitQuiz: async (_, { answers }, { user }) => {
      if (!user) throw new Error('Not authenticated');
      const questions = await Question.find();
      const score = answers.filter((a, i) => a === questions[i]?.answer).length;
      const attempt = await Attempt.create({ user: user.id, answers, score });
      return attempt.populate('user');
    },
    addQuestion: async (_, { question, options, answer }, { user }) => {
      if (!user || !user.isAdmin) throw new Error('Admin only');
      return Question.create({ question, options, answer });
    },
    deleteQuestion: async (_, { id }, { user }) => {
      if (!user || !user.isAdmin) throw new Error('Admin only');
      await Question.findByIdAndDelete(id);
      return true;
    },
  },
};

const app = express();
app.use(cors());
app.use((req, res, next) => {
  const auth = req.headers.authorization || '';
  const token = auth.replace('Bearer ', '');
  req.user = verifyToken(token);
  next();
});

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => ({ user: req.user })
});
await server.start();
server.applyMiddleware({ app, path: '/graphql' });

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quiz';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running at http://0.0.0.0:${PORT}/graphql`);
    });
  })
  .catch(err => console.error(err));
