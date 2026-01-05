import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'OpenSatIntel - Geospatial Intelligence Platform',
    description: 'Open-source satellite intelligence platform for infrastructure monitoring and geospatial analysis',
    keywords: ['satellite', 'geospatial', 'OSINT', 'intelligence', 'infrastructure'],
    authors: [{ name: 'OpenSatIntel Contributors' }],
    openGraph: {
        title: 'OpenSatIntel',
        description: 'Open-source geospatial intelligence platform',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <head>
                <link rel="icon" href="/favicon.ico" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body className={`${inter.className} bg-dark-bg text-dark-text antialiased`}>
                <div className="min-h-screen flex flex-col">
                    {children}
                </div>
            </body>
        </html>
    );
}
