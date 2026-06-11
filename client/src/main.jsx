
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

function App() {
    const [title, setTitle] = useState('');
    const create = async () => {
        const token = localStorage.getItem('token');
        await API.post('/tasks', { title }, { headers: { Authorization: `Bearer ${token}` } });
        alert('Task created');
    };
    return <div>
        <h1>Task Manager</h1>
        <input value={title} onChange={e => setTitle(e.target.value)} />
        <button onClick={create}>Create Task</button>
    </div>
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
