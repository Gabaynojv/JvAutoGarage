"use client";

import { useOrders } from "@/context/OrderContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Users, Car } from "lucide-react";
import RealtimeOrders from "@/components/admin/RealtimeOrders";
import { cars, users } from "@/lib/data";

export default function AdminDashboardPage() {
  const { orders } = useOrders();

  const totalRevenue = orders
    .filter(o => o.status === 'Delivered')
    .reduce((sum, order) => {
      const car = cars.find(c => c.id === order.carId);
      return sum + (car?.price || 0);
    }, 0);

  const totalOrders = orders.length;

  // Assuming initial users are just the admin and one regular user.
  // New users are any users beyond that.
  const newUsersCount = Math.max(0, users.length - 2); 
  const totalCars = cars.length;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-headline font-bold">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱{totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Based on delivered orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">Total orders placed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newUsersCount}</div>
            <p className="text-xs text-muted-foreground">Since launch</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cars Listed</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCars}</div>
            <p className="text-xs text-muted-foreground">Total cars in inventory</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <RealtimeOrders />
      </div>
    </div>
  );
}
