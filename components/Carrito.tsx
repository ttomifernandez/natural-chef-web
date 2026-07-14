"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, X, Plus, Minus, Trash2 } from "lucide-react";

type CartItem = { id: string; nombre: string; categoria: string; qty: number; };

const catalogItems: CartItem[] = [
  { id: "v1", nombre: "Menú del día - Opción A", categoria: "Viandas", qty: 1 },
  { id: "v2", nombre: "Menú del día - Opción B", categoria: "Viandas", qty: 1 },
  { id: "v3", nombre: "Menú vegetariano", categoria: "Viandas", qty: 1 },
  { id: "u1", nombre: "Milanesas ultracongeladas (x10)", categoria: "Ultracongelados", qty: 1 },
  { id: "u2", nombre: "Pechugas ultracongeladas (x5)", categoria: "Ultracongelados", qty: 1 },
  { id: "u3", nombre: "Empanadas ultracongeladas (x12)", categoria: "Ultracongelados", qty: 1 },
  { id: "i1", nombre: "Pack insumos básicos restaurante", categoria: "Insumos", qty: 1 },
  { id: "i2", nombre: "Caja surtida aceites y condimentos", categoria: "Insumos", qty: 1 },
];

const catColors: Record<string, string> = { Viandas: "bg-green-100 text-green-800", Ultracongelados: "bg-orange-100 text-orange-800", Insumos: "bg-stone-100 text-stone-700" };

export default function Carrito() {
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => { const s = localStorage.getItem("nc_cart"); if (s) setCart(JSON.parse(s)); }, []);
  const save = (items: CartItem[]) => { setCart(items); localStorage.setItem("nc_cart", JSON.stringify(items)); };
  const add = (item: CartItem) => { const e = cart.find((c) => c.id === item.id); e ? save(cart.map((c) => c.id === item.id ? {...c, qty: c.qty+1} : c)) : save([...cart, {...item, qty: 1}]); };
  const remove = (id: string) => save(cart.filter((c) => c.id !== id));
  const qty = (id: string, d: number) => save(cart.map((c) => c.id === id ? {...c, qty: Math.max(1,c.qty+d)} : c));
  const total = cart.reduce((a,c)=>a+c.qty,0);
  const buildMsg = () => { let m="Hola Natural Chef! Quiero consultar por:\n\n"; cart.forEach((i)=>{m+=`• ${i.qty}x ${i.nombre}\n`;}); m+="\n¿Precios y disponibilidad?"; return encodeURIComponent(m); };
  const grouped = catalogItems.reduce<Record<string,CartItem[]>>((a,i)=>{a[i.categoria]=a[i.categoria]||[];a[i.categoria].push(i);return a;},{});

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label={`Carrito (${total})`} className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-green-800 hover:bg-green-700 active:scale-95 text-white font-semibold shadow-lg px-4 py-3 rounded-full transition-all">
        <ShoppingCart size={20} />
        {total > 0 && <span className="bg-orange-500 text-white text-xs font-bold min-w-[20px] h-5 rounded-full flex items-center justify-center px-1">{total}</span>}
        <span className="text-sm hidden sm:inline">Mi pedido</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50" onClick={() => setOpen(false)} />
          <div className="w-full max-w-sm bg-white h-full overflow-y-auto flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b sticky top-0 bg-white z-10">
              <div className="flex items-center gap-2"><ShoppingCart size={20} className="text-green-700" /><h2 className="font-bold text-gray-900">Mi pedido</h2>{total>0&&<span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{total}</span>}</div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-100" aria-label="Cerrar"><X size={20} /></button>
            </div>
            {cart.length > 0 && (
              <div className="px-5 py-4 border-b">
                <div className="space-y-3">{cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="flex-1 min-w-0"><div className="text-sm font-medium text-gray-900 truncate">{item.nombre}</div><span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-0.5 ${catColors[item.categoria]}`}>{item.categoria}</span></div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button onClick={() => qty(item.id,-1)} className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-md"><Minus size={12} /></button>
                      <span className="text-sm font-semibold w-5 text-center">{item.qty}</span>
                      <button onClick={() => qty(item.id,1)} className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-md"><Plus size={12} /></button>
                      <button onClick={() => remove(item.id)} className="w-6 h-6 flex items-center justify-center text-red-400 hover:text-red-600 ml-1"><Trash2 size={12} /></button>
                    </div>
                  </div>
                ))}</div>
                <a href={`https://wa.me/5493515929043?text=${buildMsg()}`} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1dbb56] text-white font-bold px-4 py-3 rounded-xl text-sm w-full">Consultar por WhatsApp</a>
              </div>
            )}
            <div className="flex-1 px-5 py-4">
              {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat} className="mb-5">
                  <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-3 ${catColors[cat]}`}>{cat}</span>
                  <div className="space-y-2">{items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 p-3 bg-stone-50 rounded-xl hover:bg-stone-100">
                      <span className="text-sm text-gray-800">{item.nombre}</span>
                      <button onClick={() => add(item)} className="flex-shrink-0 w-7 h-7 flex items-center justify-center bg-green-700 hover:bg-green-800 text-white rounded-lg"><Plus size={14} /></button>
                    </div>
                  ))}</div>
                </div>
              ))}
            </div>
            {cart.length === 0 && <div className="flex flex-col items-center justify-center py-10 text-center text-gray-400"><ShoppingCart size={40} className="mb-3 opacity-30" /><p className="text-sm">Tu pedido está vacío.</p></div>}
          </div>
        </div>
      )}
    </>
  );
}
