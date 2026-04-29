import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Accredian Enterprise — Corporate Learning & Upskilling Platform',
  description: 'Accredian Enterprise delivers structured learning programs, live mentorship, and real-time analytics for companies that want to upskill their teams and stay ahead.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
