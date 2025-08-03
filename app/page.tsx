'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import useBookStore from './store/useBookStore';
export default function HomePage() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');

  const { data: tasks, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const res = await fetch('/api/tasks');
      return res.json();
    },
  });

  const createTask = useMutation({
    mutationFn: async (title: string) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, label: 'general', priority: 'low', status: 'pending' }),
      });
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (title) createTask.mutate(title);
          setTitle('');
        }}
        className="mb-4"
      >
        <input
          className="border p-2 mr-2"
          placeholder="New task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">
          Add
        </button>
      </form>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task: any) => (
            <li key={task.id} className="border p-2 rounded">
              <div className="font-semibold">{task.title}</div>
              <div className="text-sm text-gray-500">{task.status}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
