import { TRPCReactProvider } from '../trpc/client';
import { ReactNode } from 'react';
import '@/app/ui/reset.scss';
import '@/app/ui/global.scss';

// html main template with the trpc provider
export default function RootLayout({
  children,
}: Readonly<{children: ReactNode;}>) {
  return (
    <html lang="en">
      <body>
        <TRPCReactProvider>{children}</TRPCReactProvider>
      </body>
    </html>
  );
}
