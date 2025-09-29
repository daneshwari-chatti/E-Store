import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Banner = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate('/products'); // Adjust this route if needed
  };

  return (
    <div
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1607082349564-009cb3f8f30b)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#fff',
        padding: '100px 0',
        position: 'relative',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          padding: '50px 20px',
        }}
      >
        <Container>
          <h1 className='display-4 fw-bold'>Welcome to E-Store Shop</h1>
          <p className='lead'>
            Your one-stop destination for the latest and greatest in tech,
            fashion, and more.
          </p>
          <Button variant='warning' size='lg' onClick={handleShopNow}>
            Shop Now
          </Button>
        </Container>
      </div>
    </div>
  );
};

export default Banner;
