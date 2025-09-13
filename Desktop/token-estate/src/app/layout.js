export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: 'Inter, sans-serif',
        backgroundColor: '#f9fafb',
        margin: 0,
        padding: '20px'
      }}>
        {children}
      </body>
    </html>
  )
}