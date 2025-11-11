"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useOrders } from '@/context/OrderContext';
import { cars, brands } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { useMemo } from 'react';

export default function OrdersPage() {
  const { user } = useAuth();
  const { orders } = useOrders();

  const userOrders = useMemo(() => {
    if (!user) return [];
    return orders
      .filter(order => order.userId === user.id)
      .map(order => {
        const car = cars.find(c => c.id === order.carId);
        const brand = car ? brands.find(b => b.id === car.brandId) : undefined;
        const image = car ? PlaceHolderImages.find(img => img.id === car.imageId) : undefined;
        return { ...order, car, brand, image };
      })
      .sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime());
  }, [user, orders]);

  const getStatusVariant = (status: 'Pending' | 'Approved' | 'Delivered') => {
    switch (status) {
      case 'Delivered':
        return 'default';
      case 'Approved':
        return 'secondary';
      case 'Pending':
        return 'outline';
      default:
        return 'default';
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold">Please log in to view your orders.</h1>
        <Button asChild className="mt-4">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-headline font-bold mb-8">My Orders</h1>
      {userOrders.length > 0 ? (
        <div className="space-y-6">
          {userOrders.map(order => (
            <Card key={order.id}>
              <CardHeader className="flex flex-col sm:flex-row justify-between sm:items-center">
                <div>
                  <CardTitle className='font-headline'>Order #{order.id}</CardTitle>
                  <CardDescription>Date: {new Date(order.orderDate).toLocaleDateString()}</CardDescription>
                </div>
                <Badge variant={getStatusVariant(order.status)} className="mt-2 sm:mt-0 w-fit">{order.status}</Badge>
              </CardHeader>
              <CardContent>
                {order.car && (
                  <div className="flex items-center gap-4">
                    {order.image && (
                      <Image
                        src={order.image.imageUrl}
                        alt={order.car.name}
                        data-ai-hint={order.image.imageHint}
                        width={120}
                        height={80}
                        className="rounded-md object-cover"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold">{order.brand?.name} {order.car.name}</h3>
                      <p className="text-muted-foreground">₱{order.car.price.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
          <FileText className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold">No orders yet</h2>
          <p className="mt-2 text-muted-foreground">You haven't placed any orders with us.</p>
          <Button asChild className="mt-6">
            <Link href="/cars">Start Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
