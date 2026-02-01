'use client'
import React, { useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '../../src/context/AuthContext'
import ClientMockStarter from '../../src/components/mocks/ClientMockStarter'

const queryClient = new QueryClient()

export default function Providers({ children }: { children: React.ReactNode }) {
    const enableMock = process.env.NEXT_PUBLIC_MOCK === 'true'

    useEffect(() => { }, [])

    return (
        <QueryClientProvider client={queryClient}>
            {enableMock ? <ClientMockStarter /> : null}
            <AuthProvider>{children}</AuthProvider>
        </QueryClientProvider>
    )
}