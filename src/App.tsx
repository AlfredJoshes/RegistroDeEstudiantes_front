import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', grade: '' });

  const fetchStudents = async () => {
    const res = await axios.get('http://localhost:4000/students');
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:4000/students', form);
    setForm({ name: '', age: '', grade: '' });
    fetchStudents();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4000/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="container">
      <h1>Registro de Estudiantes</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Edad"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          placeholder="Curso"
          value={form.grade}
          onChange={(e) => setForm({ ...form, grade: e.target.value })}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} - {s.age} años - {s.grade}
            <button onClick={() => handleDelete(s.id)}>🗑️</button>
          </li>s
        ))}
      </ul>
    </div>
  );
}

export default App;
