import './globals.css'
import Providers from './components/provider'

export const metadata = {
  title: 'LMS Frontend Starter',
  description: 'Next.js + TypeScript + Tailwind LMS starter'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}