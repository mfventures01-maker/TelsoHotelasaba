import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Send, Plus, Minus, Trash2, Hotel, Wine, Utensils, Waves } from 'lucide-react';
import { MenuItem } from '@/types';

const WHATSAPP_NUMBER = '2348131672023';

interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface WhatsAppMenuOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCategory?: 'poolside' | 'lounge' | 'rooms' | 'kitchen';
  preselectedItem?: MenuItem | null;
}

export const CERTIFIED_MENUS: MenuItem[] = [
  // Pool Side Bar Menu
  {
    id: 'ps-01',
    name: 'Telso Signature Tropical Sunset Cocktails',
    description: 'White rum, passionfruit, fresh orange juice, and sparkling splash served chilled poolside.',
    category: 'poolside',
    unit_price: 650000, // ₦6,500
    image_url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80',
    is_alcohol: true,
    is_active: true,
    current_stock: 50,
    availability: 'in_stock',
  },
  {
    id: 'ps-02',
    name: 'Crispy Asaba Peppered Suya Wings & Yam Chips',
    description: 'Juicy chicken wings marinated in local suya spice, served with golden crisp yam chips.',
    category: 'poolside',
    unit_price: 850000, // ₦8,500
    image_url: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 40,
    availability: 'in_stock',
  },
  {
    id: 'ps-03',
    name: 'Chilled Coconut Water & Pineapple Mojito',
    description: 'Refreshing local coconut water mixed with fresh mint leaves and lime juice over crushed ice.',
    category: 'poolside',
    unit_price: 500000, // ₦5,000
    image_url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 60,
    availability: 'in_stock',
  },

  // Lounge Bar Menu
  {
    id: 'lb-01',
    name: 'Executive Hennessy VSOP & Premium Mixer',
    description: 'Served with chilled tonic water, ice bucket, and fresh citrus cuts.',
    category: 'lounge',
    unit_price: 8500000, // ₦85,000
    image_url: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=600&q=80',
    is_alcohol: true,
    is_active: true,
    current_stock: 25,
    availability: 'in_stock',
  },
  {
    id: 'lb-02',
    name: 'Telso VIP Charcuterie & Artisan Cheese Board',
    description: 'Smoked beef, local artisanal cheeses, crackers, olives, and cashew nuts.',
    category: 'lounge',
    unit_price: 1500000, // ₦15,000
    image_url: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 15,
    availability: 'in_stock',
  },
  {
    id: 'lb-03',
    name: 'Moët & Chandon Brut Imperial Champagne',
    description: 'Crisp champagne with bright fruitiness and an elegant maturity.',
    category: 'lounge',
    unit_price: 12000000, // ₦120,000
    image_url: 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?auto=format&fit=crop&w=600&q=80',
    is_alcohol: true,
    is_active: true,
    current_stock: 10,
    availability: 'in_stock',
  },

  // Receptionist Rooms Menu
  {
    id: 'rm-01',
    name: 'Late-Night Executive Room Platter',
    description: 'Grilled Croaker fish, fried plantains, spicy pepper soup, and chilled bottled water.',
    category: 'rooms',
    unit_price: 1800000, // ₦18,000
    image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 30,
    availability: 'in_stock',
  },
  {
    id: 'rm-02',
    name: 'Telso Deluxe English Breakfast in Bed',
    description: 'Scrambled eggs, sausage, bacon, baked beans, toast, fresh juice, and French press coffee.',
    category: 'rooms',
    unit_price: 1200000, // ₦12,000
    image_url: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 50,
    availability: 'in_stock',
  },
  {
    id: 'rm-03',
    name: 'Premium Laundry & Express Dry Cleaning Pack',
    description: 'In-room pickup and express 4-hour press for executive business attire.',
    category: 'rooms',
    unit_price: 1000000, // ₦10,000
    image_url: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 100,
    availability: 'in_stock',
  },

  // Kitchen Menu
  {
    id: 'kt-01',
    name: 'Authentic Delta Catfish Pepper Soup',
    description: 'Fresh local river catfish simmered in aromatic herbal spices, served steaming hot.',
    category: 'kitchen',
    unit_price: 950000, // ₦9,500
    image_url: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 35,
    availability: 'in_stock',
  },
  {
    id: 'kt-02',
    name: 'Chef Special Jollof Rice with Roasted Goat Meat',
    description: 'Smokey firewood Jollof rice, fried plantains, coleslaw, and tender peppered goat meat.',
    category: 'kitchen',
    unit_price: 1100000, // ₦11,000
    image_url: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 60,
    availability: 'in_stock',
  },
  {
    id: 'kt-03',
    name: 'Traditional Ofe Nsala (White Soup) with Pounded Yam',
    description: 'Authentic Delta white soup made with fresh fish and goat meat, served with fluffy pounded yam.',
    category: 'kitchen',
    unit_price: 1350000, // ₦13,500
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    is_alcohol: false,
    is_active: true,
    current_stock: 25,
    availability: 'in_stock',
  },
];

export const WhatsAppMenuOrderModal: React.FC<WhatsAppMenuOrderModalProps> = ({
  open,
  onOpenChange,
  initialCategory = 'poolside',
  preselectedItem,
}) => {
  const [activeCategory, setActiveCategory] = useState<'poolside' | 'lounge' | 'rooms' | 'kitchen'>(initialCategory);
  const [cart, setCart] = useState<CartItem[]>(() => preselectedItem ? [{ item: preselectedItem, quantity: 1 }] : []);
  const [guestName, setGuestName] = useState('');
  const [roomOrLocation, setRoomOrLocation] = useState('Room 204 / Executive Wing');
  const [notes, setNotes] = useState('');

  const filteredItems = CERTIFIED_MENUS.filter((m) => m.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => (i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.item.unit_price * i.quantity, 0);

  const handleSendWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let text = `*TELSO HOTEL ASABA - EXECUTIVE MENU ORDER*\n`;
    text += `-----------------------------------------\n`;
    text += `*Guest Name:* ${guestName || 'Valued Guest'}\n`;
    text += `*Room / Location:* ${roomOrLocation}\n`;
    text += `*Menu Department:* ${activeCategory.toUpperCase()}\n`;
    text += `-----------------------------------------\n`;
    text += `*ORDER ITEMS:*\n`;

    cart.forEach((c, idx) => {
      const lineTotal = (c.item.unit_price * c.quantity) / 100;
      text += `${idx + 1}. ${c.item.name} x${c.quantity} - ₦${lineTotal.toLocaleString()}\n`;
    });

    text += `-----------------------------------------\n`;
    text += `*TOTAL AMOUNT:* ₦${(cartTotal / 100).toLocaleString()}\n`;
    if (notes) text += `*Special Instructions:* ${notes}\n`;
    text += `-----------------------------------------\n`;
    text += `_Sent via Telso Hotel Verified Digital Menu Engine_`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-panel border border-[#C46210]/40 text-white max-w-3xl w-full" onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle className="font-montserrat font-bold text-2xl flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-[#25D366]" /> Telso Verified WhatsApp Menu Engine
            </span>
            <Badge variant="success" className="text-xs">Direct to +2348131672023</Badge>
          </DialogTitle>
        </DialogHeader>

        {/* Category Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
          <button
            onClick={() => setActiveCategory('poolside')}
            className={`p-3 rounded-xl border font-montserrat text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'poolside'
                ? 'bg-[#C46210] border-[#C46210] text-white shadow-lg'
                : 'bg-slate-900/60 border-slate-800 text-gray-400 hover:text-white'
            }`}
          >
            <Waves className="h-4 w-4" /> Pool Side Bar
          </button>

          <button
            onClick={() => setActiveCategory('lounge')}
            className={`p-3 rounded-xl border font-montserrat text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'lounge'
                ? 'bg-[#C46210] border-[#C46210] text-white shadow-lg'
                : 'bg-slate-900/60 border-slate-800 text-gray-400 hover:text-white'
            }`}
          >
            <Wine className="h-4 w-4" /> Lounge Bar
          </button>

          <button
            onClick={() => setActiveCategory('rooms')}
            className={`p-3 rounded-xl border font-montserrat text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'rooms'
                ? 'bg-[#C46210] border-[#C46210] text-white shadow-lg'
                : 'bg-slate-900/60 border-slate-800 text-gray-400 hover:text-white'
            }`}
          >
            <Hotel className="h-4 w-4" /> Reception Rooms
          </button>

          <button
            onClick={() => setActiveCategory('kitchen')}
            className={`p-3 rounded-xl border font-montserrat text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeCategory === 'kitchen'
                ? 'bg-[#C46210] border-[#C46210] text-white shadow-lg'
                : 'bg-slate-900/60 border-slate-800 text-gray-400 hover:text-white'
            }`}
          >
            <Utensils className="h-4 w-4" /> Kitchen Menu
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Menu Catalog List */}
          <div className="md:col-span-2 space-y-3 max-h-[50vh] overflow-y-auto pr-1">
            {filteredItems.map((menuItem) => {
              const inCart = cart.find((i) => i.item.id === menuItem.id);

              return (
                <div
                  key={menuItem.id}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex gap-3 items-center hover:border-[#C46210]/40 transition-all"
                >
                  <img
                    src={menuItem.image_url}
                    alt={menuItem.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-montserrat font-bold text-sm text-white truncate">{menuItem.name}</h4>
                      {menuItem.is_alcohol && <Badge variant="warning" className="text-[10px]">21+</Badge>}
                    </div>
                    <p className="text-xs text-gray-400 font-inter line-clamp-1 mt-0.5">{menuItem.description}</p>
                    <p className="text-xs font-montserrat font-bold text-[#C46210] mt-1">
                      ₦{(menuItem.unit_price / 100).toLocaleString()}
                    </p>
                  </div>

                  {inCart ? (
                    <div className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-lg border border-slate-700">
                      <button
                        onClick={() => updateQuantity(menuItem.id, -1)}
                        className="p-1 text-gray-300 hover:text-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-montserrat font-bold text-xs px-1">{inCart.quantity}</span>
                      <button
                        onClick={() => updateQuantity(menuItem.id, 1)}
                        className="p-1 text-gray-300 hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <Button size="sm" onClick={() => addToCart(menuItem)} className="bg-[#C46210] hover:bg-[#A8550E] text-xs">
                      <Plus className="h-3.5 w-3.5 mr-1" /> Add
                    </Button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cart & Guest Info Summary */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-montserrat font-bold text-sm text-white flex items-center justify-between pb-2 border-b border-slate-800">
                <span>Your Selected Tray</span>
                <span className="text-[#25D366] text-xs">{cart.length} Items</span>
              </h3>

              {cart.length === 0 ? (
                <div className="py-8 text-center text-gray-500 font-inter text-xs">
                  Select delicious items from the menu to start your order.
                </div>
              ) : (
                <div className="space-y-2 py-3 max-h-[22vh] overflow-y-auto">
                  {cart.map(({ item, quantity }) => (
                    <div key={item.id} className="flex items-center justify-between text-xs font-inter">
                      <div className="truncate pr-2">
                        <span className="text-white font-medium">{item.name}</span>
                        <span className="text-gray-400 text-[10px] block">x{quantity}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="font-montserrat font-bold text-gray-200">
                          ₦{((item.unit_price * quantity) / 100).toLocaleString()}
                        </span>
                        <button onClick={() => updateQuantity(item.id, -quantity)} className="text-red-400 hover:text-red-300">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Delivery Details */}
              <div className="space-y-2 border-t border-slate-800 pt-3 mt-2">
                <div>
                  <label className="text-[10px] font-montserrat uppercase tracking-wider text-gray-400 block mb-1">Your Name</label>
                  <Input
                    placeholder="Chief Okonjo"
                    className="h-8 text-xs bg-slate-950"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-montserrat uppercase tracking-wider text-gray-400 block mb-1">Room / Table / Poolside Cabana</label>
                  <Input
                    placeholder="Room 204 or Cabana 3"
                    className="h-8 text-xs bg-slate-950"
                    value={roomOrLocation}
                    onChange={(e) => setRoomOrLocation(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-montserrat uppercase tracking-wider text-gray-400 block mb-1">Special Notes</label>
                  <Input
                    placeholder="Extra ice, spicy sauce..."
                    className="h-8 text-xs bg-slate-950"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 mt-2">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-montserrat text-gray-400">Total Bill:</span>
                <span className="font-montserrat font-bold text-lg text-[#25D366]">
                  ₦{(cartTotal / 100).toLocaleString()}
                </span>
              </div>

              <Button
                disabled={cart.length === 0}
                onClick={handleSendWhatsAppOrder}
                className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-montserrat font-bold py-5 text-xs tracking-wider"
              >
                <Send className="mr-2 h-4 w-4" /> Order via WhatsApp (+2348131672023)
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
