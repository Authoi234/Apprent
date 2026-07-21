import { ClerkProvider } from "@clerk/nextjs"

export const metadata = {
    title: 'Apprent',
    description: 'Empowering Minds, Shaping Futures - Apprent: Most favourite platform for students to study accross the world'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <ClerkProvider
            afterSignOutUrl="/"
        >
            <html
                lang="en"
                className={`h-full antialiased scroll-smooth`}
            >
                <body className="min-h-full flex flex-col">{children}</body>
            </html>
        </ClerkProvider>
    )
}