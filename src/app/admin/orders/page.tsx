"use client";

import { useOrders } from '@/context/OrderContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { Order } from '@/lib/data';
import { users, cars } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function AdminOrdersPage() {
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
    <div className="space-y-8">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Orders</h1>
          <p className="text-muted-foreground">Manage all customer orders.</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className='font-headline'>All Orders</CardTitle>
          <CardDescription>View and manage all orders in the system.</CardDescription>
        </CardHeader>
        <CardContent>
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
              {orders.map((order) => {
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
        </CardContent>
      </Card>
    </div>
  );
}
