"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MenuItem, SiteConfigWithComputed } from './menu-core';
import { Search, ShoppingCart, Plus, Minus, X } from 'lucide-react';

// --- CONTEXTO DO CARRINHO ---
interface CartItem extends MenuItem {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: MenuItem) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id));

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(0, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }).filter(i => i.quantity > 0));
  };

  const clearCart = () => setItems([]);
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};

// --- COMPONENTES DE UI ---

export function ProductCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  return (
    <div className="flex flex-col rounded-xl border border-[#efe3d2] bg-white p-4 shadow-sm transition hover:shadow-md">
      {item.imageUrl && (
        <img src={item.imageUrl} alt={item.name} className="mb-3 h-40 w-full rounded-lg object-cover" />
      )}
      <div className="flex flex-1 flex-col">
        <h3 className="text-lg font-semibold text-[#4c3823]">{item.name}</h3>
        <p className="mt-1 text-sm text-[#87735b] line-clamp-2">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-[#b37944]">
            {item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
          <button 
            onClick={() => addItem(item)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2debe] text-[#4c3823] transition hover:bg-[#e7dccd]"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CartSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, total, updateQuantity } = useCart();
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
      <div className="h-full w-full max-w-md bg-[#fdf7ef] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#efe3d2] pb-4">
          <h2 className="text-xl font-bold text-[#4c3823]">Seu Pedido</h2>
          <button onClick={onClose} className="text-[#87735b] hover:text-[#4c3823]"><X /></button>
        </div>
        
        <div className="mt-6 flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-center text-[#87735b]">Seu carrinho está vazio.</p>
          ) : (
            items.map(item => (
              <div key={item.id} className="mb-4 flex items-center justify-between rounded-lg bg-white p-3 shadow-sm">
                <div>
                  <h4 className="font-medium text-[#4c3823]">{item.name}</h4>
                  <p className="text-sm text-[#b37944]">
                    {(item.price * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, -1)} className="rounded-full bg-[#f2debe] p-1"><Minus className="h-4 w-4" /></button>
                  <span className="w-4 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="rounded-full bg-[#f2debe] p-1"><Plus className="h-4 w-4" /></button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-auto border-t border-[#efe3d2] pt-6">
            <div className="flex justify-between text-xl font-bold text-[#4c3823]">
              <span>Total:</span>
              <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
            <button className="mt-6 w-full rounded-xl bg-[#25d366] py-4 font-bold text-white shadow-lg transition hover:bg-[#1ebe57]">
              Finalizar no WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
