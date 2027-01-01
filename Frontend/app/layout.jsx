import { ClerkProvider } from '@clerk/nextjs';
import { Geist } from 'next/font/google';
import './globals.css';
import { TooltipProvider } from '@/components/ui/tooltip';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata = {
  title: 'Ganitam Nirmoktra',
  description: 'Mathematics. Unlocked.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!publishableKey) {
    throw new Error('Missing NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY');
  }

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      signInForceRedirectUrl="/chat"
      signUpForceRedirectUrl="/chat"
      afterSignOutUrl="/"
    >
      <html lang="en" className={geist.variable}>
        <body>
          <TooltipProvider>{children}</TooltipProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
