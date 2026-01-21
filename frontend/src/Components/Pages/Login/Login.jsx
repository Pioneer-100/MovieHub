import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import './Login.css';


const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';



const Login = () => {
  const [action, setAction] = useState('Login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const navigate=useNavigate();

  

  const handleChange = field => event => {
    setForm(previous => ({ ...previous, [field]: event.target.value }));
  };

  const handleSubmit = async () => {
    if (loading) {
      return;
    }
    const payload =
      action === 'Login'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
    if (!payload.email || !payload.password || (action === 'Sign Up' && !payload.name)) {
      setFeedback({ type: 'error', text: 'All fields are required' });
      return;
    }
    try {
      setLoading(true);
      setFeedback({ type: '', text: '' });
      const response = await fetch(
        `${API_BASE}/auth/${action === 'Login' ? 'login' : 'register'}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to complete request');
      }
      if (data.token) {
        localStorage.setItem('authToken', data.token);
      }
      if (action === 'Sign Up') {
        setFeedback({ type: 'success', text: 'Account created. You can now log in.' });
        setAction('Login');
        setForm({ name: '', email: payload.email, password: '' });
      } else {
        setFeedback({ type: 'success', text: 'Login successful' });
        navigate('/Home');
      }
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const toggleAction = nextAction => {
    if (action === nextAction) {
      return;
    }
    setFeedback({ type: '', text: '' });
    setAction(nextAction);
  };

  return (
    <div className='container'>
      <div className='header'>
        <div className='text'>{action}</div>
        <div className='underline'></div>
      </div>
      <div className='inputs'>
        {action === 'Sign Up' && (
          <div className='input'>
            <input
              type='text'
              placeholder='Username'
              value={form.name}
              onChange={handleChange('name')}
              required
            />
          </div>
        )}
        <div className='input'>
          <input
            type='email'
            placeholder='Email'
            value={form.email}
            onChange={handleChange('email')}
            required
          />
        </div>
        <div className='input'>
          <input
            type='password'
            placeholder='Password'
            value={form.password}
            onChange={handleChange('password')}
            required
          />
        </div>
      </div>
      {action === 'Sign Up' ? <div 
        className='toggle-signup'
        
        onClick={() => (toggleAction('Login'))}
        >
          Return to login 
        </div> : 
        <div className='forgot-password'>
          Lost password? <span><a href='/' onClick={(e) => e.preventDefault()}>Click Here</a></span>
        </div>
      }
      {action === 'Sign Up' ? <div></div> :
        <div
         className='toggle-signup'
          onClick={(e) =>toggleAction('Sign Up')}
         >
          Create a new account? 
          {/* <span className='slink'>Click Here</span> */}
        </div>
      }
      {feedback.text && <div className={`message ${feedback.type}`}>{feedback.text}</div>}
      <div className='submit-container'>
        {/* <div
          className={action === 'Sign Up' ? 'submit gray' : 'submit'}
          onClick={() => [toggleAction('Sign Up') , handleSubmit()]}
        >
          Sign up
        </div> */}
        {/* <div className='submit' onClick={handleSubmit}>
          {loading ? 'Please wait...' : action}
        </div> */}
        <div
          className='submit'
          // onClick={() => [toggleAction('Login') , handleSubmit()]}
           onClick={() => handleSubmit()}
        >
          {action}
        </div>
      </div>
    </div>
  );
};

export default Login;
