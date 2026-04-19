// Eski yanlış importunu sil ve şunu yapıştır:
import { blogPosts, BlogPost } from "../data/blogData";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-12">
      <h1 className="text-4xl font-black uppercase mb-12 border-b border-zinc-700 pb-4">
        NAVORI PORTAL - ANA SAYFA
      </h1>
      <div className="grid grid-cols-1 gap-6">
        {/* Buraya anasayfada göstermek istediğin içerikleri ekleyebilirsin */}
        <Link href="/blog" className="text-xl hover:text-yellow-500">Haberlere Git →</Link>
        <Link href="/arac" className="text-xl hover:text-yellow-500">Araçları İncele →</Link>
      </div>
    </main>
  );
}