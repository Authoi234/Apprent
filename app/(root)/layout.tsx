import { ClerkProvider } from "@clerk/nextjs"
import IconProvider from "../../components/provider/IconProvider"
import "../globals.css";

export const metadata = {
  title: 'Apprent',
  description: 'Empowering Minds, Shaping Futures - Apprent: Most favourite platform for students to study accross the world'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      afterSignOutUrl="/"
    >
      <html
        lang="en"
        className={`h-full antialiased scroll-smooth`}
      >
        <body className="min-h-full flex flex-col"><IconProvider>{children}</IconProvider></body>
      </html>
    </ClerkProvider>
  );
}
