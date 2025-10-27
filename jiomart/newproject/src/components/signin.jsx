import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/signin.css';

function Signin() {
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleSignIn = () => {
    // Only allow if phone starts with 6,7,8,9 and has 10 digits
    if (/^[6-9]\d{9}$/.test(phone)) {
      navigate('/');
    } else {
      alert('Please enter a valid phone number starting with 6, 7, 8, or 9.');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  const isValidPhone = /^[6-9]\d{9}$/.test(phone);

  return (
    <div>
      <div className='box'>
        <button onClick={handleBack} className='x'>X</button>
        <h1>Almost there!</h1>
        <p>Simply sign in to place your order</p>
        +91
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          maxLength={10}
          placeholder="Mobile Number"
        />
        <br /><br />
        <button
          onClick={handleSignIn}
          disabled={!isValidPhone}
          style={{
            backgroundColor: isValidPhone ? '#007bff' : '#ccc',
            cursor: isValidPhone ? 'pointer' : 'not-allowed',
          }}
        >
          Sign In
        </button>
        <h6>
          By signing in, you agree to our <span>Terms and Conditions of Use</span> <br />
          and <span>Privacy Policy</span>
        </h6>
      </div>
    </div>
  );
}

export default Signin;
