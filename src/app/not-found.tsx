'use client';

import Link from 'next/link';
import "./globals.css";

export default function NotFound() {
    return (
        <html lang="en">
            <body>
                <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
                    <h2 className="text-3xl font-bold text-slate-900">404 - Not Found</h2>
                    <p className="text-slate-600 mt-2">Could not find requested resource</p>
                    <Link href="/" className="text-primary hover:underline mt-6 font-medium">
                        Return Home
                    </Link>
                </div>
            </body>
        </html>
    );
}
