import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'আল্লাহর মহিমা - ইসলামিক নাশিদ',
  description: 'একটি হৃদয়-ছোঁয়া ইসলামিক বাংলা নাশিদ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  )
}
