import type { ReactNode } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const themeInit = `try{document.documentElement.dataset.theme=localStorage.getItem("theme:"+location.pathname.split("/app/")[0])==="dark"?"dark":"light"}catch(e){}`;

export const metadata = { title: "Datastore Browser" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <header className="topbar">
          <strong>Catalog explorer (AG-262 rebased)</strong>
          <ThemeToggle />
        </header>
        {children}
      </body>
    </html>
  );
}
