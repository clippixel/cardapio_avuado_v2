"use client";

import React, { useState } from 'react';
import { MenuData, SiteConfigWithComputed } from './menu-core';
import { ProductCard, CartSheet, useCart } from './menu-components';
import { ShoppingCart, Search } from 'lucide-react';

interface MenuClientPageProps {
  menuData: MenuData;
  siteConfig: SiteConfigWithComputed;
}

export default function MenuClientPage({ menuData, siteConfig }: MenuClientPageProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { items } = useCart();
  
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const filteredItems = menuData.items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f9f3ea] pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#efe3d2] bg-[#fdf7ef] px-4 py-4 shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#4c3823]">{siteConfig.restaurantName}</h1>
            <p className="text-xs text-[#87735b]">O melhor cardápio da região</p>
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#e7dccd] text-[#4c3823]"
          >
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#b37944] text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Busca */}
      <div className="mx-auto mt-6 max-w-5xl px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#87735b]" />
          <input 
            type="text" 
            placeholder="Buscar pratos..."
            className="w-full rounded-xl border border-[#efe3d2] bg-white py-3 pl-10 pr-4 outline-none focus:border-[#b37944]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categorias e Produtos */}
      <main className="mx-auto mt-8 max-w-5xl px-4">
        {menuData.categories.map(category => {
          const itemsInCategory = filteredItems.filter(i => i.category === category.name);
          if (itemsInCategory.length === 0) return null;
          
          return (
            <section key={category.name} className="mb-10">
              <h2 className="mb-6 text-2xl font-bold text-[#4c3823] border-l-4 border-[#b37944] pl-3">
                {category.name}
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {itemsInCategory.map(item => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
