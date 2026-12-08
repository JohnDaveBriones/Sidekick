import './globals.css';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });
export const metadata = { title: 'SIdekick – Micro-Agency Marketplace', description: 'Your Skills. Your Side Hustle.', appleWebApp: { capable: true, title: 'SIdekick' } };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#111111' };
export default function RootLayout({ children }) {
  return (<html lang="en"><body className={inter.className}>{children}</body></html>);
}
