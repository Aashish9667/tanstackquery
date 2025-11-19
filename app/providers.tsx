"use client";
import * as React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";


export default function Providers({ children }: { children: React.ReactNode }) {
  const [client] =React.useState(new QueryClient());

  return (
    <QueryClientProvider client={client} >
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
