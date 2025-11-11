"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useOrders } from '@/context/OrderContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { PlaceHolderImages, ImagePlaceholder } from '@/lib/placeholder-images';
import { X, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { toast } = useToast();
  const router = useRouter();

  const imageMap = new Map<string, ImagePlaceholder>(PlaceHolderImages.map(img => [img.id, img]));

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = () => {
    addOrder(cartItems);
    toast({
      title: "Order Placed!",
      description: "Thank you for trusting us.",
    });
    clearCart();
    router.push('/orders');
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-headline font-bold mb-8">Your Cart</h1>
      {cartItems.length > 0 ? (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[120px]">Image</TableHead>
                      <TableHead>Car</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="w-[50px]">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cartItems.map((item) => {
                      const image = imageMap.get(item.imageId);
                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            {image && (
                              <Image
                                src={image.imageUrl}
                                alt={item.name}
                                data-ai-hint={image.imageHint}
                                width={100}
                                height={67}
                                className="rounded-md object-cover"
                              />
                            )}
                          </TableCell>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell className="text-right">₱{item.price.toLocaleString()}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₱{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Fees</span>
                  <span>Calculated at next step</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₱{total.toLocaleString()}</span>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4">
                <Button size="lg" className="w-full" onClick={handlePlaceOrder}>Place Order</Button>
                <Button variant="outline" asChild className="w-full">
                  <Link href="/cars">Continue Shopping</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
          <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">Looks like you haven't added any cars yet.</p>
          <Button asChild className="mt-6">
            <Link href="/cars">Start Browsing</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
