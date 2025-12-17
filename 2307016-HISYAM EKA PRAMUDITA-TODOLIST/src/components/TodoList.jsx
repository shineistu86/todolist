import React from 'react';

const TodoList = ({ todos }) => {
  if (todos.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        marginTop: '2rem',
        padding: '1rem'
      }}>
        <p style={{ color: 'black' }}>Belum ada tugas. Tambahkan tugas baru!</p>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '1rem',
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap', // Agar kartu berjajar ke samping jika layar cukup lebar
      justifyContent: 'flex-start', // Kartu-kartu mulai dari kiri
      gap: '1rem'
    }}>
      <h2 style={{ width: '100%', textAlign: 'left', marginBottom: '1rem', color: 'black' }}>Daftar Tugas</h2>
      {todos.map(todo => (
        <div 
          key={todo.id} 
          style={{
            backgroundColor: 'white',
            border: '1px solid black', // Border hitam solid tipis
            borderRadius: '10px', // Sudut tumpul
            padding: '1rem', // Padding untuk jarak konten ke border
            width: '200px', // Lebar tetap agar bisa menampung beberapa kartu dalam satu baris
            boxSizing: 'border-box',
            fontFamily: 'Arial, sans-serif',
            color: 'black' // Warna teks hitam
          }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'black', wordWrap: 'break-word' }}>Judul: {todo.title}</h3>
          <p style={{ margin: '0', color: 'black', wordWrap: 'break-word' }}>deskripsi: {todo.description}</p>
        </div>
      ))}
    </div>
  );
};

export default TodoList;