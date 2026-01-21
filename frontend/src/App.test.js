import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Login component', () => {
  render(<App />);
  const loginHeader = screen.getByText('Login', { selector: '.text' });
  expect(loginHeader).toBeInTheDocument();
});
