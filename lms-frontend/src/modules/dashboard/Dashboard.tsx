'use client'
import React from 'react'

export default function Dashboard() {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p className="text-gray-600">Welcome — your frontend is connected.</p>
            <div className="mt-6">
                <div className="bg-white shadow rounded p-4">
                    <strong>Sample data:</strong>
                    <ul className="list-disc pl-5 mt-2 text-sm text-gray-700">
                        <li>Student A</li>
                        <li>Student B</li>
                        <li>Classroom 1</li>
                    </ul>
                </div>
            </div>
        </main>
    )
}