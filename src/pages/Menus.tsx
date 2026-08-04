import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CERTIFIED_MENUS, WhatsAppMenuOrderModal } from '@/components/WhatsAppMenuOrderModal';
import { Utensils, Waves, Wine, Hotel, ShoppingBag, PhoneCall, Send, Sparkles } from 'lucide-react';

export const Menus: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'poolside' | 'lounge' | 'rooms' | 'kitchen'>('poolside');
  const [modalOpen, setModalOpen] = useState(false);

  const categoryHeadings = {
    poolside: { title: 'Pool Side Bar Menu', desc: 'Tropical cocktails, peppered wings, chilled mocktails, and fresh coconut water.' },
    lounge: { title: 'Lounge Bar Menu', desc: 'Premium cognacs, champagnes, vintage wines, and artisanal cheese boards.' },
    rooms: { title: 'Receptionist Rooms Menu', desc: 'Late-night executive platters, English breakfast in bed, and dry cleaning packs.' },
    kitchen: { title: 'Kitchen Menu', desc: 'Delta river catfish pepper soup, firewood Jollof rice with goat meat, and Ofe Nsala.' },
  };

  const filteredItems = CERTIFIED_MENUS.filter((m) => m.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] text-xs font-montserrat font-bold mb-2">
            <PhoneCall className="h-3.5 w-3.5" /> Direct WhatsApp Ordering: +2348131672023
          </div>
          <h1 className="font-montserrat font-bold text-3xl md:text-5xl text-white">
            Telso Hotel Menu Engine
          </h1>
          <p className="text-gray-400 font-inter text-sm md:text-base mt-1">
            Browse our certified food & beverage menus across four departments.
          </p>
        </div>

        <Button onClick={() => setModalOpen(true)} variant="whatsapp" className="py-6 px-6 text-sm font-bold shadow-xl">
          <ShoppingBag className="mr-2 h-5 w-5" /> Open WhatsApp Order Builder
        </Button>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={() => setActiveCategory('poolside')}
          className={`p-4 rounded-2xl border font-montserrat text-sm font-bold flex flex-col items-center gap-2 transition-all cursor-pointer ${
            activeCategory === 'poolside'
              ? 'bg-[#C46210] border-[#C46210] text-white shadow-xl shadow-[#C46210]/20'
              : 'bg-slate-900 border-slate-800 text-gray-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Waves className="h-6 w-6" /> Pool Side Bar
        </button>

        <button
          onClick={() => setActiveCategory('lounge')}
          className={`p-4 rounded-2xl border font-montserrat text-sm font-bold flex flex-col items-center gap-2 transition-all cursor-pointer ${
            activeCategory === 'lounge'
              ? 'bg-[#C46210] border-[#C46210] text-white shadow-xl shadow-[#C46210]/20'
              : 'bg-slate-900 border-slate-800 text-gray-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Wine className="h-6 w-6" /> Lounge Bar
        </button>

        <button
          onClick={() => setActiveCategory('rooms')}
          className={`p-4 rounded-2xl border font-montserrat text-sm font-bold flex flex-col items-center gap-2 transition-all cursor-pointer ${
            activeCategory === 'rooms'
              ? 'bg-[#C46210] border-[#C46210] text-white shadow-xl shadow-[#C46210]/20'
              : 'bg-slate-900 border-slate-800 text-gray-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Hotel className="h-6 w-6" /> Reception Rooms
        </button>

        <button
          onClick={() => setActiveCategory('kitchen')}
          className={`p-4 rounded-2xl border font-montserrat text-sm font-bold flex flex-col items-center gap-2 transition-all cursor-pointer ${
            activeCategory === 'kitchen'
              ? 'bg-[#C46210] border-[#C46210] text-white shadow-xl shadow-[#C46210]/20'
              : 'bg-slate-900 border-slate-800 text-gray-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Utensils className="h-6 w-6" /> Kitchen Menu
        </button>
      </div>

      {/* Category Heading Description */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
        <h2 className="font-montserrat font-bold text-2xl text-white">{categoryHeadings[activeCategory].title}</h2>
        <p className="text-gray-300 font-inter text-sm mt-1">{categoryHeadings[activeCategory].desc}</p>
      </div>

      {/* Menu Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="glass-panel border-none text-white overflow-hidden flex flex-col justify-between hover:scale-[1.02] transition-transform">
            <div>
              <div className="h-48 overflow-hidden relative">
                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3">
                  <Badge variant="success">In Stock</Badge>
                </div>
              </div>

              <CardContent className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-montserrat font-bold text-base text-white">{item.name}</h3>
                  {item.is_alcohol && <Badge variant="warning">21+</Badge>}
                </div>
                <p className="text-xs text-gray-400 font-inter leading-relaxed">{item.description}</p>
              </CardContent>
            </div>

            <div className="p-5 pt-0 flex justify-between items-center border-t border-slate-800/60 mt-2">
              <span className="font-montserrat font-bold text-xl text-[#C46210]">
                ₦{(item.unit_price / 100).toLocaleString()}
              </span>

              <Button onClick={() => setModalOpen(true)} variant="whatsapp" size="sm" className="text-xs">
                <Send className="mr-1.5 h-3.5 w-3.5" /> Order on WhatsApp
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal */}
      <WhatsAppMenuOrderModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        initialCategory={activeCategory}
      />
    </div>
  );
};
