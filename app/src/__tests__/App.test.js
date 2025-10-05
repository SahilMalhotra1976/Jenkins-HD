import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

test('renders app and can add a task', () => {
  render(<App />);
  const input = screen.getByLabelText('task-input');
  fireEvent.change(input, { target: { value: 'Test task' }});
  fireEvent.submit(input.closest('form'));
  expect(screen.getByText('Test task')).toBeInTheDocument();
});
