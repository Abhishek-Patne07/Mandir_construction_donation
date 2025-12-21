import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body style={{ margin: 0, padding: 0 }}>

        <main style={{ width: "100vw", height: "100vh" }}>
          {children}
        </main>

        {/* footer remove */}
        {/* <footer>Footer</footer> */}
      </body>
    </html>
  );
}
