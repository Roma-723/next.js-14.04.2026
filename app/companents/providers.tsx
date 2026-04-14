"use client"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react'

export default function Providers({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const queryClient = new QueryClient()
    

    return (
        <div>
            <QueryClientProvider client={queryClient} >
                {children}
            </QueryClientProvider>
        </div>
    )
}
