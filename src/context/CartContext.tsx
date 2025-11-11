
"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Car } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

type CartContextType = {
  cartItems: Car[];
  addToCart: (car: Car) => void;
  removeFromCart: (carId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Car[]>([]);
  const { toast } = useToast();

  const addToCart = useCallback((car: Car) => {
    if (cartItems.find((item) => item.id === car.id)) {
      toast({
        title: 'Already in Cart',
        description: `${car.name} is already in your cart.`,
      });
    } else {
      setCartItems((prevItems) => [...prevItems, car]);
      toast({
        title: 'Added to Cart',
        description: `Successfully added ${car.name} to your cart.`,
      });
    }
  }, [cartItems, toast]);

  const removeFromCart = useCallback((carId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== carId));
    toast({
      title: 'Removed from Cart',
      description: 'The item has been removed from your cart.',
      variant: 'destructive',
    });
  }, [toast]);

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
