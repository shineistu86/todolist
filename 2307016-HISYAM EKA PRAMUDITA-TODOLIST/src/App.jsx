import React, { useState } from 'react';
import Header from './components/Header';
import TodoListForm from './components/TodoListForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [todos, setTodos] = useState([]);
  const name = "Hisyam Eka Pramudita";
  const nim = "2307016";

  const handleLogin = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="App" style={{
      backgroundColor: '#d1fae5', // Tetap menggunakan background hijau muda
      minHeight: '100vh',
      padding: '0'
    }}>
      <Header 
        isLogin={isLogin} 
        handleLogin={handleLogin} 
        name={name} 
      />
      
      {!isLogin ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: 'calc(100vh - 80px)',
          textAlign: 'center'
        }}>
          <div style={{
            backgroundColor: 'white', // Background putih polos
            border: '1px solid black', // Border hitam
            borderRadius: '0', // Tidak ada radius
            padding: '2rem', // Jarak dalam
            minWidth: '300px',
            boxShadow: 'none'
          }}>
            <h1 style={{
              fontSize: '2rem',
              color: 'black', // Warna teks hitam
              margin: '0 0 0.5rem 0',
              fontWeight: 'bold'
            }}>
              Selamat Datang
            </h1>
            <p style={{
              fontSize: '1.2rem',
              color: 'black', // Warna teks hitam
              margin: '0.25rem 0',
              fontWeight: 'bold'
            }}>
              {name}
            </p>
            <p style={{
              fontSize: '1.2rem',
              color: 'black', // Warna teks hitam
              margin: '0.25rem 0',
              fontWeight: 'bold'
            }}>
              {nim}
            </p>
          </div>
        </div>
      ) : (
        <>
          <TodoListForm setTodos={setTodos} />
          <TodoList todos={todos} />
        </>
      )}
    </div>
  );
}

export default App;