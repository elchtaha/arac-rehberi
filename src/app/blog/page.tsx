import { blogPosts, BlogPost } from "../../data/blogData";
import Link from "next/link";
import { Metadata } from "next";

// Google'ın siteni "profesyonel haber sitesi" olarak görmesi için bu kısım şart
export const metadata: Metadata = {
  title: "Haberler",
  description: "Otomobil dünyasından en son gelişmeler, teknik analizler ve Navori özel haberleri.",
};

export default function BlogList() {
  return (
    <main className="min-h-screen bg-black text-white p-12">
      <h1 className="text-4xl font-black uppercase mb-12 border-b border-zinc-700 pb-4">
        GÜNCEL HABERLER
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post: BlogPost) => (
          <Link 
            href={`/blog/${post.slug}`} 
            key={post.slug} 
            className="border border-zinc-800 p-8 hover:border-white transition-all hover:bg-zinc-900 group"
          >
            <span className="text-xs text-yellow-500 font-bold uppercase tracking-widest">{post.tarih}</span>
            <h2 className="text-2xl font-bold mt-3 mb-4 group-hover:text-yellow-500 transition-colors duration-300">
              {post.baslik}
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed">{post.ozet}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}