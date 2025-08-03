'use client'
import './globals.css';
import { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={queryClient}>
          <main className="max-w-2xl mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
            {children}
          </main>
        </QueryClientProvider>
      </body>
    </html>
  );
}