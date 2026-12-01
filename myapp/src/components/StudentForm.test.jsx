import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import StudentForm from './StudentForm';

const queryClient = new QueryClient();

describe('StudentForm tests', () => {
  test('opens modal dialog and accepts input', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <StudentForm />
      </QueryClientProvider>
    );

    await userEvent.click(screen.getByText(/Новый студент/i));

    expect(screen.getByText(/Добавить нового студента/i)).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/ФИО студента/i);
    await userEvent.type(nameInput, 'Иван Иванов');
    expect(nameInput).toHaveValue('Иван Иванов');
  });
});