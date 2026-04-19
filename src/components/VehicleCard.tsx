import Link from 'next/link';

export default function VehicleCard({ marka, model, fiyat }: { marka: string, model: string, fiyat: string }) {
  return (
    <div className="bg-zinc-900 p-6 border border-zinc-800 hover:border-white transition-all duration-300 group cursor-pointer">
      <div className="h-48 bg-zinc-800 mb-4 flex items-center justify-center text-zinc-500 font-mono group-hover:bg-zinc-700 transition">
        GÖRSEL ALANI
      </div>
      <h3 className="text-2xl font-bold uppercase tracking-tight text-white">{marka} {model}</h3>
      <p className="text-zinc-400 mt-2 font-mono">{fiyat}</p>
      
      <Link href={`/arac/${marka.toLowerCase()}-${model.toLowerCase()}`}>
        <span className="block mt-4 w-full border border-white py-2 text-center text-sm uppercase tracking-widest hover:bg-white hover:text-black transition">
          İncele
        </span>
      </Link>
    </div>
  );
}