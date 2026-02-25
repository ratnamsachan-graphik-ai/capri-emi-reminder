import type {Metadata} from 'next';
import './globals.css';
<<<<<<< HEAD

export const metadata: Metadata = {
  title: 'NextDraft Studio | AI-Powered Next.js Prototyper',
  description: 'Generate, edit, and prototype Next.js applications in real-time with AI assistance.',
=======
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Manba Finance',
  description: 'This is a demo link and should only be used for demonstration purposes.',
  icons: {
    icon: 'https://www.manbafinance.com/wp-content/uploads/2023/09/manba-fav-150x150.png',
  },
>>>>>>> 55d02f63253c8aa8406a40c3667761a6c18851aa
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<<<<<<< HEAD
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent/20 selection:text-accent-foreground/80">
        {children}
      </body>
    </html>
  );
}
=======
    <html lang="en" className="light">
      <body className="antialiased text-[14px]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
>>>>>>> 55d02f63253c8aa8406a40c3667761a6c18851aa
