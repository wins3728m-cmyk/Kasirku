import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Kasirku - Inventory & Sales System',
  description: 'Modern business management application'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
