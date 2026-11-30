import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import LoginForm from './LoginForm';
import { AuthProvider } from '../context/AuthContext';

describe('LoginForm tests', () => {
  test('renders login form elements', () => {
    render(
      <AuthProvider>
        <LoginForm />
      </AuthProvider>
    );

    expect(screen.getByText(/Авторизация в системе/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Войти/i })).toBeInTheDocument();
  });

  test('allows user to type username and password', async () => {
    render(
      <AuthProvider>
        <LoginForm />
      </AuthProvider>
    );

    const usernameInput = screen.getByLabelText(/Логин/i);
    await userEvent.type(usernameInput, 'admin');

    expect(usernameInput).toHaveValue('admin');
  });
});