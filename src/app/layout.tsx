import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DailySpark - Your Daily Brain Micro-Challenge',
  description: 'Ignite your mind with 60-second brain puzzles every day.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0, viewport-fit=cover" />
      </head>
      <body className="font-body antialiased selection:bg-primary/20 selection:text-primary">
        <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
          {/* Subtle background decoration */}
          <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
          <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
          {children}
        </div>
      </body>
    </html>
  );
}