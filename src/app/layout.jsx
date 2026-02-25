import '../styles/globals.css'

export const metadata = {
  title: 'Twilio Intelligent Outbound 2026 | Solutions Arch',
  description: 'Converted Next.js app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 font-sans antialiased selection:bg-red-200 selection:text-red-900">
        {children}
      </body>
    </html>
  )
}
