"use client";

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cars, brands } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function CarDetailClient({ params }: { params: { id: string } }) {
  const { id } = params;
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const car = cars.find((c) => c.id === id);
  if (!car) {
    notFound();
  }

  const brand = brands.find((b) => b.id === car.brandId);
  const carImage = PlaceHolderImages.find((img) => img.id === car.imageId);

  const handleAddToCart = () => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to add items to your cart.',
        variant: 'destructive',
      });
      router.push('/login');
      return;
    }
    addToCart(car);
  };

  const handleOrderNow = () => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please log in to place an order.',
        variant: 'destructive',
      });
      router.push('/login');
      return;
    }
    addToCart(car);
    router.push('/cart');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
        <Card className="overflow-hidden">
          {carImage && (
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={carImage.imageUrl}
                alt={car.name}
                data-ai-hint={carImage.imageHint}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </Card>
        <div>
          <h1 className="text-4xl font-headline font-bold">{brand?.name} {car.name}</h1>
          <p className="text-3xl font-semibold text-primary mt-4">₱{car.price.toLocaleString()}</p>
          <p className="mt-4 text-muted-foreground">{car.description}</p>

          <Separator className="my-6" />

          <h3 className="text-xl font-headline font-semibold mb-4">Key Features</h3>
          <ul className="space-y-2">
            {car.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Separator className="my-6" />

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="flex-1" onClick={handleOrderNow}>
              Order Now
            </Button>
            <Button size="lg" variant="outline" className="flex-1" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
