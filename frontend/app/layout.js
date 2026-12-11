import './globals.css';
import { ThemeProvider } from 'next-themes';
import { AuthProvider } from '../context/AuthContext';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'RicozContract | Enterprise Contract Lifecycle Management',
  description: 'Create, negotiate, approve, execute, and renew contracts from one secure, intelligent workspace.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem themes={['light', 'dark']}>
          <AuthProvider>{children}</AuthProvider>
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
