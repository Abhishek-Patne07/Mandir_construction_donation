import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body style={{ margin: 0, padding: 0 }}>
        <main style={{ width: "100vw", minHeight: "100vh" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
