"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Order, Car } from '@/lib/data';
import { orders as initialOrders } from '@/lib/data';
import { useAuth } from './AuthContext';

type OrderContextType = {
  orders: Order[];
  addOrder: (items: Car[]) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { user } = useAuth();

  const addOrder = useCallback((items: Car[]) => {
    if (!user) return;

    const newOrders: Order[] = items.map((item, index) => ({
      id: `ORD-${String(orders.length + index + 1).padStart(3, '0')}`,
      userId: user.id,
      carId: item.id,
      orderDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
    }));

    setOrders(prevOrders => [...newOrders, ...prevOrders]);
  }, [user, orders.length]);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  }, []);


  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
