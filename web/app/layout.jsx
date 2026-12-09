import "@fontsource/mukta/400.css";
import "@fontsource/mukta/500.css";
import "@fontsource/mukta/600.css";
import "@fontsource/mukta/700.css";
import "./globals.css";
import Nav from "@/components/Nav";
import SW from "@/components/SW";

export const metadata = {
  title: "Lok Sewa Computer Engineer Prep",
  description: "Daily notes, MCQs and written practice for the Lok Sewa Aayog Computer Engineer exam.",
  manifest: "/loksewa-mcq/manifest.json",
  icons: { icon: "/loksewa-mcq/icon.svg", apple: "/loksewa-mcq/icon.svg" },
};
// Applies the saved theme before first paint, so pages never flash the wrong colours.
const THEME_SCRIPT = `try{var t=JSON.parse(localStorage.getItem("lsmcq.theme")||"{}");var e=document.documentElement;if(t.mode&&t.mode!=="system")e.setAttribute("data-mode",t.mode);e.setAttribute("data-accent",t.accent||"blue")}catch(_){}`;
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#003893" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-accent="blue" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div className="shell">
          <Nav />
          <main className="main">{children}</main>
        </div>
        <SW />
      </body>
    </html>
  );
}
