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
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#003893" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
