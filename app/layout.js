export const metadata = {
  title: 'Todo App',
  description: 'Simple todo app for Vercel deploy test',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
