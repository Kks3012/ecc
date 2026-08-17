import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Elective Courses Catalogue',
  description: 'Каталог вибіркових дисциплін для здобувачів освіти',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}