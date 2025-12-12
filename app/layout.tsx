import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Rock App",
  description: "ロックなNext.jsアプリ🔥",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-black text-white">
        <header className="w-full flex justify-between items-center px-6 py-4 bg-zinc-900 border-b border-zinc-700">
          <Link href="/" className="text-2xl font-bold">ROCK🔥</Link>
          <nav className="flex gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>

        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}