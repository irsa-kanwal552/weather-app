import React, { useState } from 'react';
import search_icon from '../assets/search.png';

const TestClick = () => {
  const [msg, setMsg] = useState('Click the image!');

  const handleClick = () => {
    console.log('Image clicked!');
    setMsg('✅ Image Click Working!');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <p>{msg}</p>
      <img
        src={search_icon}
        alt="Search"
        onClick={handleClick}
        style={{ width: '50px', cursor: 'pointer' }}
      />
    </div>
  );
};

export default TestClick;

