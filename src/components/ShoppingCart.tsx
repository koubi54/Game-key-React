import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Trash2, CreditCard, ShoppingBag } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';

interface ShoppingCartProps {
  onClose: () => void;
}

export default function ShoppingCartComponent({ onClose }: ShoppingCartProps) {
  const { cart, removeFromCart, clearCart, addPurchase } = useAppStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add purchases and clear cart
    addPurchase(cart);
    clearCart();
    
    setIsProcessing(false);
    onClose();
    
    toast.success('Purchase successful! Check your dashboard for your keys.');
  };

  if (cart.length === 0) {
    return (
      <div className="h-full flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Shopping Cart
          </SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
          <p className="text-muted-foreground mb-4">
            Add some games to get started!
          </p>
          <Button onClick={onClose}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <SheetHeader>
        <SheetTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <ShoppingBag className="w-5 h-5 mr-2" />
            Shopping Cart
          </div>
          <Badge variant="secondary">{cart.length} items</Badge>
        </SheetTitle>
      </SheetHeader>

      <div className="flex-1 overflow-y-auto py-4">
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.product.id} className="flex items-center space-x-3 p-3 border rounded-lg">
              <img
                src={item.product.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100'}
                alt={item.product.title}
                className="w-16 h-16 object-cover rounded"
              />
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm line-clamp-1">
                  {item.product.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {item.product.platform} • {item.product.region}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-semibold text-green-600">
                    ${item.product.price}
                  </span>
                  <Badge variant="outline" className="text-xs">
                    Qty: {item.quantity}
                  </Badge>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeFromCart(item.product.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t pt-4 space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium">Total:</span>
          <span className="text-xl font-bold text-green-600">
            ${totalAmount.toFixed(2)} USD
          </span>
        </div>
        
        <Separator />
        
        <div className="space-y-2">
          <Button 
            onClick={handleCheckout}
            disabled={isProcessing}
            className="w-full"
            size="lg"
          >
            <CreditCard className="w-4 h-4 mr-2" />
            {isProcessing ? 'Processing...' : 'Checkout'}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => clearCart()}
            className="w-full"
            size="sm"
          >
            Clear Cart
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground text-center">
          Secure checkout • Instant delivery • 30-day support
        </p>
      </div>
    </div>
  );
}