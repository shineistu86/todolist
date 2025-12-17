import React from 'react';

const Header = ({ isLogin, handleLogin, name }) => {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: 'white', // Background putih polos
      borderBottom: '1px solid black' // Border bawah hitam
    }}>
      <h2 style={{ margin: 0, color: 'black' }}>Praktikum Web</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {isLogin && <span style={{ color: 'black' }}>Hi, {name}</span>}
        <button 
          onClick={handleLogin}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: 'white', // Background putih
            color: 'black', // Warna teks hitam
            border: '1px solid black', // Border hitam
            borderRadius: '0', // Tidak ada radius
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          {isLogin ? 'Logout' : 'Login'}
        </button>
      </div>
    </header>
  );
};

export default Header;