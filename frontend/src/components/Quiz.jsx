import React, { useState } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';

const GET_QUESTIONS = gql`
  query {
    getQuestions {
      id
      question
      options
    }
  }
`;
const SUBMIT_QUIZ = gql`
  mutation SubmitQuiz($answers: [String!]!) {
    submitQuiz(answers: $answers) { score }
  }
`;

export default function Quiz() {
  const { loading, error, data } = useQuery(GET_QUESTIONS);
  const [submitQuiz] = useMutation(SUBMIT_QUIZ);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(null);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return null;

  const handleChange = (idx, value) => {
    const next = [...answers];
    next[idx] = value;
    setAnswers(next);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const { data: result } = await submitQuiz({ variables: { answers } });
    setScore(result.submitQuiz.score);
  };

  if (score !== null) return <h2>Your score: {score} / {data.getQuestions.length}</h2>;

  return (
    <form onSubmit={handleSubmit}>
      <h2>Quiz</h2>
      {data.getQuestions.map((q, i) => (
        <div key={q.id}>
          <strong>{q.question}</strong>
          <ul>
            {q.options.map(opt => (
              <li key={opt}>
                <label>
                  <input
                    type="radio"
                    name={`q${i}`}
                    value={opt}
                    checked={answers[i] === opt}
                    onChange={() => handleChange(i, opt)}
                    required
                  />
                  {opt}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <button type="submit">Submit</button>
    </form>
  );
}
