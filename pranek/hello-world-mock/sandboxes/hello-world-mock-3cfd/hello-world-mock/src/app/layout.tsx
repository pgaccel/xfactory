import type { ReactNode } from "react";
import "./globals.css";
import ThemeToggle from "../components/ThemeToggle";

const themeInit = `try{document.documentElement.dataset.theme=localStorage.getItem("theme:"+location.pathname.split("/app/")[0])==="dark"?"dark":"light"}catch(e){}`;

export const metadata = { title: "Hello, world" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <header className="topbar">
          <span className="app-name">Hello World Mock</span>
          <ThemeToggle />
        </header>
        {children}
      </body>
    </html>
  );
}
