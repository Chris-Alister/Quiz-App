import React, { useState } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';

const GET_QUESTIONS = gql`
  query { getQuestions { id question options answer } }
`;
const ADD_QUESTION = gql`
  mutation Add($question: String!, $options: [String!]!, $answer: String!) {
    addQuestion(question: $question, options: $options, answer: $answer) { id }
  }
`;
const DELETE_QUESTION = gql`
  mutation Del($id: ID!) { deleteQuestion(id: $id) }
`;

export default function AdminPanel() {
  const { loading, error, data, refetch } = useQuery(GET_QUESTIONS);
  const [addQuestion] = useMutation(ADD_QUESTION);
  const [deleteQuestion] = useMutation(DELETE_QUESTION);
  const [form, setForm] = useState({ question: '', options: '', answer: '' });
  const [err, setErr] = useState('');

  const handleAdd = async e => {
    e.preventDefault();
    setErr('');
    try {
      await addQuestion({ variables: {
        question: form.question,
        options: form.options.split(',').map(s => s.trim()),
        answer: form.answer
      }});
      setForm({ question: '', options: '', answer: '' });
      refetch();
    } catch (e) { setErr(e.message); }
  };

  const handleDelete = async id => {
    await deleteQuestion({ variables: { id } });
    refetch();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      <h2>Admin Panel</h2>
      <form onSubmit={handleAdd}>
        <input value={form.question} onChange={e=>setForm(f=>({...f,question:e.target.value}))} placeholder="Question" required />
        <input value={form.options} onChange={e=>setForm(f=>({...f,options:e.target.value}))} placeholder="Options (comma separated)" required />
        <input value={form.answer} onChange={e=>setForm(f=>({...f,answer:e.target.value}))} placeholder="Answer" required />
        <button type="submit">Add Question</button>
      </form>
      {err && <p style={{color:'red'}}>{err}</p>}
      <ul>
        {data.getQuestions.map(q => (
          <li key={q.id}>
            <b>{q.question}</b> ({q.options.join(', ')})
            <button onClick={()=>handleDelete(q.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
