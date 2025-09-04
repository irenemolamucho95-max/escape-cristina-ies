import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/escape_cristina_5puzzles.json')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Cargando escape room...</p>;

  return (
    <div style={{padding:'2rem', fontFamily:'Arial'}}>
      <h1>{data.title}</h1>
      <p>{data.description}</p>
      <ol>
        {data.puzzles.map(p => (
          <li key={p.id}>
            <strong>{p.location}</strong>: {p.question || p.text || 'Puzzle'}
          </li>
        ))}
      </ol>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
