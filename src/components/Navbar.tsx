import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-8 border-b border-zinc-800 bg-black">
      <Link href="/" className="text-xl font-black italic tracking-widest text-white">
        NAVORI<span className="text-yellow-500">PORTAL</span>
      </Link>
      <div className="flex gap-6 uppercase text-xs tracking-widest text-zinc-400">
        <Link href="/" className="hover:text-white transition">Araçlar</Link>
        <Link href="/blog" className="hover:text-white transition">Haberler</Link>
        <Link href="/privacy" className="hover:text-white transition">Gizlilik</Link>
        <Link href="/contact" className="hover:text-white transition">İletişim</Link>
      </div>
    </nav>
  );
}