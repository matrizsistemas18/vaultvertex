// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders vaultvertex title', () => {
    render(<App />);
    const titleElement = screen.getByText(/vaultvertex/i);
    expect(titleElement).toBeInTheDocument();
});
