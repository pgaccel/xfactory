import "./globals.css";
import ThemeToggle from "../components/ThemeToggle";

const themeInit = `try{document.documentElement.dataset.theme=localStorage.getItem("theme:"+location.pathname.split("/app/")[0])==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <header className="topbar">
          <span className="app-name">Hello World Test App</span>
          <ThemeToggle />
        </header>
        {children}
      </body>
    </html>
  );
}
