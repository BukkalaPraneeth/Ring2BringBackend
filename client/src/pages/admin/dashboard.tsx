import { useQuery } from "@tanstack/react-query";
import { Package, Store, Users, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Order, Restaurant, DeliveryBoy } from "@shared/schema";

export default function AdminDashboard() {
  const { data: orders } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  const { data: restaurants } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants"],
  });

  const { data: deliveryBoys } = useQuery<DeliveryBoy[]>({
    queryKey: ["/api/delivery-boys"],
  });

  const activeOrders = orders?.filter(
    (o) => !["delivered", "cancelled"].includes(o.status)
  ).length || 0;

  const totalRevenue = orders?.reduce((sum, order) => sum + order.totalAmount, 0) || 0;

  const activeRestaurants = restaurants?.filter((r) => r.isActive).length || 0;

  const availableDeliveryBoys = deliveryBoys?.filter((d) => d.isAvailable).length || 0;

  const stats = [
    {
      title: "Active Orders",
      value: activeOrders,
      icon: Package,
      description: "Orders in progress",
    },
    {
      title: "Total Revenue",
      value: `$${(totalRevenue / 100).toFixed(2)}`,
      icon: TrendingUp,
      description: "All time revenue",
    },
    {
      title: "Active Restaurants",
      value: activeRestaurants,
      icon: Store,
      description: `Out of ${restaurants?.length || 0} total`,
    },
    {
      title: "Available Delivery",
      value: availableDeliveryBoys,
      icon: Users,
      description: `Out of ${deliveryBoys?.length || 0} total`,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your Ring2Bring operations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} data-testid={`card-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid={`text-${stat.title.toLowerCase().replace(/\s+/g, "-")}-value`}>
                  {stat.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {orders && orders.length > 0 ? (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-semibold">#{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.customerName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      ${(order.totalAmount / 100).toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {order.status.replace(/_/g, " ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No orders yet
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
