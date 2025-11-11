"use client";

import { useOrders } from '@/context/OrderContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { Order } from '@/lib/data';
import { users, cars } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { ShoppingBag } from 'lucide-react';


export default function RealtimeOrders() {
  const { orders, updateOrderStatus } = useOrders();
  const { toast } = useToast();

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    updateOrderStatus(orderId, newStatus);
    toast({
      title: "Order Status Updated",
      description: `Order ${orderId} has been updated to "${newStatus}".`,
    });
  };
  
  const getStatusVariant = (status: Order['status']) => {
    switch (status) {
      case 'Delivered': return 'default';
      case 'Approved': return 'secondary';
      case 'Pending': return 'outline';
      default: return 'default';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className='font-headline'>Recent Orders</CardTitle>
        <CardDescription>A live feed of new orders from users.</CardDescription>
      </CardHeader>
      <CardContent>
        {orders.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Car</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.slice(0, 10).map((order) => {
                const user = users.find(u => u.id === order.userId);
                const car = cars.find(c => c.id === order.carId);
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{user?.name}</TableCell>
                    <TableCell>{car?.name}</TableCell>
                    <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Select value={order.status} onValueChange={(value: Order['status']) => handleStatusChange(order.id, value)}>
                        <SelectTrigger className="w-[120px] focus:ring-0 focus:ring-offset-0">
                          <Badge variant={getStatusVariant(order.status)}>
                              <SelectValue placeholder="Status" />
                          </Badge>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Approved">Approved</SelectItem>
                          <SelectItem value="Delivered">Delivered</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-64 border-2 border-dashed rounded-lg">
            <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">No orders yet</h3>
            <p className="text-muted-foreground mt-1">New orders will appear here as they are placed.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
