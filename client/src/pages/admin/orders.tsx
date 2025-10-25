import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Package, User, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Order, Restaurant, DeliveryBoy } from "@shared/schema";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  preparing: "bg-purple-100 text-purple-700 border-purple-200",
  out_for_delivery: "bg-orange-100 text-orange-700 border-orange-200",
  delivered: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export default function AdminOrders() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { toast } = useToast();

  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    refetchInterval: 5000,
  });

  const { data: restaurants } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants"],
  });

  const { data: deliveryBoys } = useQuery<DeliveryBoy[]>({
    queryKey: ["/api/delivery-boys"],
  });

  const updateOrderMutation = useMutation({
    mutationFn: async ({ orderId, data }: { orderId: string; data: any }) => {
      return await apiRequest("PATCH", `/api/orders/${orderId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Order updated",
        description: "Order has been updated successfully",
      });
    },
  });

  const handleStatusChange = (orderId: string, status: string) => {
    updateOrderMutation.mutate({ orderId, data: { status } });
  };

  const handleAssignDelivery = (orderId: string, deliveryBoyId: string) => {
    updateOrderMutation.mutate({ orderId, data: { deliveryBoyId } });
  };

  const getRestaurantName = (restaurantId: string) => {
    return restaurants?.find((r) => r.id === restaurantId)?.name || "Unknown";
  };

  const sortedOrders = [...(orders || [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Order Management</h1>
        <p className="text-muted-foreground">
          Manage and track all customer orders
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      ) : sortedOrders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedOrders.map((order) => {
            const orderItems = JSON.parse(order.items);
            return (
              <Card
                key={order.id}
                className="hover-elevate cursor-pointer"
                onClick={() => setSelectedOrder(order)}
                data-testid={`card-order-${order.id}`}
              >
                <CardHeader className="space-y-0 pb-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <CardTitle className="text-lg">
                        #{order.id.slice(0, 8)}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {getRestaurantName(order.restaurantId)}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className={statusColors[order.status]}
                    >
                      {order.status.replace(/_/g, " ")}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{order.customerName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{order.customerPhone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </span>
                    </div>
                    {order.deliveryBoyId && deliveryBoys && (
                      <div className="flex items-center gap-2 text-sm">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {deliveryBoys.find((db) => db.id === order.deliveryBoyId)?.name || "Assigned"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t">
                    <p className="text-sm text-muted-foreground mb-2">
                      {orderItems.length} items
                    </p>
                    <p className="text-lg font-bold">
                      ${(order.totalAmount / 100).toFixed(2)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
            <p className="text-muted-foreground">
              Orders will appear here once customers start ordering
            </p>
          </CardContent>
        </Card>
      )}

      {/* Order Details Dialog */}
      {selectedOrder && (
        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Order #{selectedOrder.id.slice(0, 8)}</DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Status Update */}
              <div>
                <label className="text-sm font-semibold mb-2 block">
                  Order Status
                </label>
                <Select
                  value={selectedOrder.status}
                  onValueChange={(value) =>
                    handleStatusChange(selectedOrder.id, value)
                  }
                >
                  <SelectTrigger data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="preparing">Preparing</SelectItem>
                    <SelectItem value="out_for_delivery">
                      Out for Delivery
                    </SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Delivery Boy Assignment */}
              {deliveryBoys && deliveryBoys.length > 0 && (
                <div>
                  <label className="text-sm font-semibold mb-2 block">
                    Assign Delivery Boy
                  </label>
                  <Select
                    value={selectedOrder.deliveryBoyId || undefined}
                    onValueChange={(value) =>
                      handleAssignDelivery(selectedOrder.id, value)
                    }
                  >
                    <SelectTrigger data-testid="select-delivery-boy">
                      <SelectValue placeholder="Select delivery boy" />
                    </SelectTrigger>
                    <SelectContent>
                      {deliveryBoys
                        .filter((db) => db.isAvailable)
                        .map((db) => (
                          <SelectItem key={db.id} value={db.id}>
                            {db.name} - {db.phone}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Customer Info */}
              <div>
                <h3 className="text-sm font-semibold mb-2">Customer Details</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-muted-foreground">Name:</span>{" "}
                    {selectedOrder.customerName}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Phone:</span>{" "}
                    {selectedOrder.customerPhone}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Address:</span>{" "}
                    {selectedOrder.customerAddress}
                  </p>
                  {selectedOrder.notes && (
                    <p>
                      <span className="text-muted-foreground">Notes:</span>{" "}
                      {selectedOrder.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="text-sm font-semibold mb-2">Order Items</h3>
                <div className="space-y-2">
                  {JSON.parse(selectedOrder.items).map((item: any, index: number) => (
                    <div
                      key={index}
                      className="flex justify-between text-sm p-2 rounded bg-muted"
                    >
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-semibold">
                        ${((item.price * item.quantity) / 100).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-lg font-bold mt-4 pt-4 border-t">
                  <span>Total</span>
                  <span>${(selectedOrder.totalAmount / 100).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
