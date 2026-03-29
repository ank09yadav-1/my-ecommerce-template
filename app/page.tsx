// Template: E-commerce Store (app/page.tsx)
"use client";
import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, User, ShoppingBag, Star, ArrowRight } from 'lucide-react';

export default function EcommerceTemplate() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <nav className="border-b px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-50">
        <h1 className="text-2xl font-black italic">FLUXI<span className="text-blue-600">SHOP</span></h1>
        <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest">
           <span>Men</span><span>Women</span><span>Accessories</span><span>Sale</span>
        </div>
        <div className="flex gap-4">
          <Search className="w-5 h-5" /><User className="w-5 h-5" /><ShoppingCart className="w-5 h-5" />
        </div>
      </nav>

      <section className="p-6 md:p-12">
        <div className="bg-slate-100 rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="flex-1 space-y-6 z-10">
            <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">New Arrival</span>
            <h2 className="text-5xl md:text-8xl font-black leading-none">NIKE AIR <br/>MAX 270</h2>
            <p className="text-gray-500 max-w-md">Experience infinite comfort with our largest Air unit yet. Engineered for pure performance and unmatched style.</p>
            <button className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-blue-600 transition-colors">Shop Now - $150</button>
          </div>
          <div className="flex-1 relative">
             <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
             <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop" className="relative -rotate-12 hover:rotate-0 transition-transform duration-700" alt="shoe" />
          </div>
        </div>
      </section>

      <section className="p-6 md:p-12 space-y-8">
        <div className="flex justify-between items-end">
          <h3 className="text-3xl font-black">Featured Collection</h3>
          <span className="text-blue-600 font-bold border-b-2 border-blue-600 cursor-pointer">View All</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[1,2,3,4].map(i => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] bg-gray-50 rounded-3xl overflow-hidden mb-4 relative">
                 <img src={`https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur py-3 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity font-bold">Quick Add +</button>
              </div>
              <h4 className="font-bold">Air Jordan Retro</h4>
              <p className="text-gray-500 text-sm">$129.00</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
