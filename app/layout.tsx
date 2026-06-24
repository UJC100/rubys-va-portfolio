
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Cormorant_Garamond, Inter } from "next/font/google"


export const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
})
export const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        headingFont.variable,
        "font-sans",
        bodyFont.variable
      )}
    >
      <body className="scroll-smooth text-black">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
