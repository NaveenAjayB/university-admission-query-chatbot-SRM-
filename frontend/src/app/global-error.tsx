"use client";

import { RefreshCw } from 'lucide-react';

export default function GlobalError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
                <div className="text-center px-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-3">Critical Error</h1>
                    <p className="text-gray-500 mb-6 text-sm">The application encountered a fatal error.</p>
                    <button
                        onClick={reset}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl text-sm font-semibold"
                    >
                        <RefreshCw size={16} /> Reload
                    </button>
                </div>
            </body>
        </html>
    );
}
