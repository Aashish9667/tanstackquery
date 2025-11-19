
"use client"
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="/favicon.png" rel="icon" sizes="any" />
         </head>
      <body className="max-w-[1200px] mx-auto p-6">
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </body>
     
    </html>
  );
}
