import { render, screen, queryByAttribute } from '@testing-library/react';
import App from './App';

test('renders the Dinner Menu heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Dinner Menu/i);
  expect(headingElement).toBeInTheDocument();
});

test('verifies MenuItem renders with correct ID and price', () => {
  const { container } = render(<App />); 
  
  const getById = queryByAttribute.bind(null, 'id');
  const menuItemDiv = getById(container, 'menu-item-1');
  
  expect(menuItemDiv).toBeInTheDocument();

  const priceElement = screen.getByText(/\$12/i);
  expect(priceElement).toBeInTheDocument();
});