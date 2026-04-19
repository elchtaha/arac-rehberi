"use client";

import { useState } from 'react';
import VehicleCard from './VehicleCard';
import { vehicles, Vehicle } from "../data/vehicles";

export default function VehicleList() {
  const [arama, setArama] = useState("");
  const [kategori, setKategori] = useState("Hepsi");

  // Filtreleme mantığı: TypeScript artık her şeyi biliyor
  const filtrelenmisAraclar = vehicles.filter((v: Vehicle) => {
    const aramaUyumu = v.marka.toLowerCase().includes(arama.toLowerCase()) || 
                       v.model.toLowerCase().includes(arama.toLowerCase());
    
    const kategoriUyumu = kategori === "Hepsi" || v.kategori === kategori;
    
    return aramaUyumu && kategoriUyumu;
  });

  return (
    <div className="w-full">
      {/* Arama ve Kategori Barı */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="ARAÇ MODELİ ARA..."
          className="flex-1 bg-zinc-900 border border-zinc-700 p-4 text-white font-mono uppercase focus:outline-none focus:border-white"
          onChange={(e) => setArama(e.target.value)}
        />
        
        <select 
          className="bg-zinc-900 border border-zinc-700 p-4 text-white font-mono uppercase cursor-pointer"
          onChange={(e) => setKategori(e.target.value)}
        >
          <option value="Hepsi">TÜM KATEGORİLER</option>
          <option value="Spor">SPOR</option>
          <option value="Klasik">KLASİK</option>
        </select>
      </div>
      
      {/* Liste */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filtrelenmisAraclar.map((arac: Vehicle) => (
          <VehicleCard 
            key={arac.id} 
            marka={arac.marka} 
            model={arac.model} 
            fiyat={arac.fiyat} 
          />
        ))}
      </div>
    </div>
  );
}