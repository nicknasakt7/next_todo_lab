import '@/app/globals.css';
import { Metadata } from 'next';
import { Roboto } from 'next/font/google';

export const metadata: Metadata = {
  title: { template: '%s | Basic Todo', default: 'Basic Todo' },
  description: 'world no.1',
};

const roboto = Roboto({
  weight: ['300', '600'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${roboto.className}`}>{children}</body>
    </html>
  );
}
