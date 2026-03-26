import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mining Company Management',
  description: 'Internal finance and operations dashboard'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
