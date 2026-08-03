import { useState, FormEvent } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle2, Ticket } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  isDarkMode: boolean;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  isDarkMode,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway' | 'delivery'>('takeaway');
  const [checkoutComplete, setCheckoutComplete] = useState<{
    orderId: string;
    total: number;
    itemsCount: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 3.00 : 0.00;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'BREW10') {
      setDiscountPercent(10);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try "BREW10" for 10% off.');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setCheckoutComplete({
      orderId,
      total,
      itemsCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    });
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
      {/* Background overlay click */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Drawer Container */}
      <div
        className={`relative z-10 w-full max-w-md h-full flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
          isDarkMode ? 'bg-[#1A120B] text-[#E5E5CB]' : 'bg-[#FAF7F2] text-[#1C1310]'
        }`}
      >
        {/* Header */}
        <div className={`p-5 border-b flex items-center justify-between ${
          isDarkMode ? 'border-[#3C2A21]' : 'border-[#E8DEC8]'
        }`}>
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#D5CEA3]" />
            <h3 className="text-xl font-bold font-serif-title text-[#E5E5CB]">Your Cart</h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D5CEA3] text-[#1A120B] font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#3C2A21] text-[#D5CEA3] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {checkoutComplete ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold font-serif-title text-[#E5E5CB]">Order Received!</h3>
            <p className="text-xs text-[#D5CEA3] font-bold tracking-widest uppercase">
              Order ID: {checkoutComplete.orderId}
            </p>
            <p className={`text-xs ${isDarkMode ? 'text-[#D5CEA3]/90' : 'text-[#5E4E46]'}`}>
              Thank you! Your order of {checkoutComplete.itemsCount} items (${checkoutComplete.total.toFixed(2)}) is being prepared with care by our barista team.
            </p>
            <div className={`p-4 rounded-xl text-xs w-full ${isDarkMode ? 'bg-[#241812] border border-[#3C2A21]' : 'bg-[#F2ECE1]'}`}>
              Estimated Ready Time: <strong className="text-[#D5CEA3]">10 - 15 minutes</strong>
            </div>
            <button
              onClick={() => {
                setCheckoutComplete(null);
                onClose();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-bold text-sm shadow-md"
            >
              Continue Browsing
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-[#3C2A21] text-[#D5CEA3] flex items-center justify-center">
              <i className="fa-solid fa-mug-hot text-3xl opacity-80 text-[#D5CEA3]"></i>
            </div>
            <h4 className="text-xl font-bold font-serif-title text-[#E5E5CB]">Your Cart is Empty</h4>
            <p className={`text-xs max-w-xs ${isDarkMode ? 'text-[#D5CEA3]/80' : 'text-[#5E4E46]'}`}>
              Explore our artisanal coffees, fresh croissants, and desserts to add items to your cart.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D5CEA3] to-[#C67C4E] text-[#1A120B] font-bold text-xs shadow-md"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {/* Order Type Toggle */}
            <div className={`p-1 rounded-xl flex border ${
              isDarkMode ? 'bg-[#241812] border-[#3C2A21]' : 'bg-[#F2ECE1] border-[#E8DEC8]'
            }`}>
              {(['takeaway', 'dine-in', 'delivery'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    orderType === type
                      ? 'bg-[#D5CEA3] text-[#1A120B] shadow-sm font-bold'
                      : 'text-[#D5CEA3]/60 hover:text-[#E5E5CB]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
              {cart.map((ci) => (
                <div
                  key={ci.item.id}
                  className={`p-3 rounded-xl border flex items-center space-x-3 ${
                    isDarkMode ? 'bg-[#241812] border-[#3C2A21]' : 'bg-white border-[#E8DEC8]'
                  }`}
                >
                  <img
                    src={ci.item.image}
                    alt={ci.item.name}
                    className="w-14 h-14 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm font-serif-title truncate text-[#E5E5CB]">{ci.item.name}</h4>
                    <p className="text-xs text-[#D5CEA3] font-semibold">
                      ${ci.item.price.toFixed(2)} each
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(ci.item.id, -1)}
                        className="w-6 h-6 rounded bg-[#3C2A21] hover:bg-[#D5CEA3] hover:text-[#1A120B] text-[#E5E5CB] flex items-center justify-center text-xs font-bold transition-colors"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold px-1 text-[#E5E5CB]">{ci.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(ci.item.id, 1)}
                        className="w-6 h-6 rounded bg-[#3C2A21] hover:bg-[#D5CEA3] hover:text-[#1A120B] text-[#E5E5CB] flex items-center justify-center text-xs font-bold transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end justify-between self-stretch">
                    <button
                      onClick={() => onRemoveItem(ci.item.id)}
                      className="text-[#D5CEA3]/60 hover:text-red-400 p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-sm">
                      ${(ci.item.price * ci.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="pt-2">
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <Ticket className="w-4 h-4 absolute left-3 top-3 text-[#D5CEA3]" />
                  <input
                    type="text"
                    placeholder="Promo Code (try BREW10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs uppercase ${
                      isDarkMode ? 'bg-[#1A120B] border-[#3C2A21] text-[#E5E5CB] placeholder-[#D5CEA3]/50' : 'bg-white border-[#E8DEC8]'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#3C2A21] hover:bg-[#D5CEA3] hover:text-[#1A120B] text-[#E5E5CB] font-semibold text-xs transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[11px] text-red-400 mt-1">{promoError}</p>}
              {discountPercent > 0 && (
                <p className="text-[11px] text-emerald-400 font-semibold mt-1">
                  ✓ 10% discount applied!
                </p>
              )}
            </form>
          </div>
        )}

        {/* Footer Totals & Checkout Button */}
        {!checkoutComplete && cart.length > 0 && (
          <div className={`p-5 border-t space-y-3 ${
            isDarkMode ? 'border-[#3C2A21] bg-[#1A120B]' : 'border-[#E8DEC8] bg-[#F2ECE1]/60'
          }`}>
            <div className="space-y-1 text-xs text-[#D5CEA3]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#E5E5CB]">${subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-[#E5E5CB]">${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold font-serif-title pt-2 border-t border-[#3C2A21] text-[#E5E5CB]">
                <span>Total</span>
                <span className="text-[#D5CEA3]">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D5CEA3] via-[#C67C4E] to-[#B8A880] text-[#1A120B] font-bold text-sm shadow-xl shadow-[#D5CEA3]/20 hover:scale-[1.01] transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>Place Order (${total.toFixed(2)})</span>
              <ArrowRight className="w-4 h-4 text-[#1A120B]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
