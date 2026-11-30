import { describe, test, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import GroupList from './GroupList';
import api from '../api';

// Подменяем api, чтобы тест не зависел от запущенного бэкенда
vi.mock('../api', () => ({
  default: {
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

describe('GroupList tests', () => {
  test('fetches and displays groups', async () => {
    // Задаем фейковый ответ от сервера
    api.get.mockResolvedValueOnce({
      data: [
        { id: 1, name: 'ИС-21' },
        { id: 2, name: 'ВТ-22' },
      ],
    });

    render(
      <QueryClientProvider client={queryClient}>
        <GroupList />
      </QueryClientProvider>
    );

    // Ждем, пока данные появятся в таблице
    await waitFor(() => {
      expect(screen.getByText(/Список групп/i)).toBeInTheDocument();
      expect(screen.getByText(/ИС-21/i)).toBeInTheDocument();
      expect(screen.getByText(/ВТ-22/i)).toBeInTheDocument();
    });
  });
});