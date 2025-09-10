import React from 'react';
import { gql, useQuery } from '@apollo/client';

const GET_ATTEMPTS = gql`
  query {
    getAttempts {
      id
      score
      createdAt
    }
  }
`;

export default function Attempts() {
  const { loading, error, data } = useQuery(GET_ATTEMPTS);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return null;
  return (
    <div>
      <h2>Your Attempts</h2>
      <ul>
        {data.getAttempts.map(a => (
          <li key={a.id}>
            Score: {a.score} | Date: {new Date(a.createdAt).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
