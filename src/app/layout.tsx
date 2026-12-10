import NavBar from "./components/NavBar";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col">
        <div>
          {children}
        </div>
      </body>
    </html>
  );
}
