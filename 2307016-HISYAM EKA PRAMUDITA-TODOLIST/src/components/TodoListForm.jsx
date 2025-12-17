import React, { useState } from 'react';

const TodoListForm = ({ setTodos }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Judul tidak boleh kosong!');
      return;
    }

    // Show confirmation alert
    alert(`Berhasil menambahkan todo. Judul: ${title} Deskripsi: ${description}`);
    
    // Add new todo to the list
    setTodos(prevTodos => [
      ...prevTodos,
      {
        id: Date.now(),
        title,
        description
      }
    ]);
    
    // Reset form fields
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} style={{
      maxWidth: '400px', // Ukuran lebih kecil
      margin: '2rem auto',
      padding: '15px', // Padding lebih kecil
      border: '1px solid black', // Border hitam
      backgroundColor: 'white', // Background putih polos
      borderRadius: '0', // Tidak ada radius
      fontFamily: 'Arial, sans-serif',
      color: 'black' // Warna teks hitam
    }}>
      <h2 style={{ marginBottom: '1rem', textAlign: 'left', color: 'black' }}>Tambah Tugas Baru</h2>
      
      <div style={{ marginBottom: '0.8rem' }}>
        <label htmlFor="title" style={{ display: 'block', marginBottom: '0.3rem', textAlign: 'left', fontWeight: 'bold', color: 'black' }}>
          Judul:
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: '100%',
            padding: '0.4rem',
            border: '1px solid black', // Border hitam
            boxSizing: 'border-box',
            fontFamily: 'Arial, sans-serif',
            color: 'black' // Warna teks hitam
          }}
          required
        />
      </div>
      
      <div style={{ marginBottom: '0.8rem' }}>
        <label htmlFor="description" style={{ display: 'block', marginBottom: '0.3rem', textAlign: 'left', fontWeight: 'bold', color: 'black' }}>
          deskripsi:
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: '100%',
            padding: '0.4rem',
            border: '1px solid black', // Border hitam
            boxSizing: 'border-box',
            minHeight: '60px',
            fontFamily: 'Arial, sans-serif',
            color: 'black' // Warna teks hitam
          }}
        />
      </div>
      
      <button 
        type="submit"
        style={{
          width: '100%',
          padding: '0.4rem',
          backgroundColor: 'white', // Background putih
          color: 'black', // Warna teks hitam
          border: '1px solid black', // Border hitam
          cursor: 'pointer',
          textAlign: 'center',
          fontWeight: 'bold',
          fontFamily: 'Arial, sans-serif'
        }}
      >
        Tambahkan
      </button>
    </form>
  );
};

export default TodoListForm;