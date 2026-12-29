import './globals.css';
import type { Metadata, Viewport } from 'next';
export const metadata: Metadata = { title: 'Dreambound', description: 'An interactive fantasy story that follows your rhythm.', applicationName: 'Dreambound', appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Dreambound' } };
export const viewport: Viewport = { themeColor: '#10101b', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
