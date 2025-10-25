import { useState, useEffect } from "react";
import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Star, Clock, ShoppingCart, Plus, Minus, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Restaurant, MenuItem } from "@shared/schema";

type CartItem = {
  menuItem: MenuItem;
  quantity: number;
};

export default function RestaurantPage() {
  const [, params] = useRoute("/restaurant/:id");
  const restaurantId = params?.id;
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Load cart from localStorage on mount
  useEffect(() => {
    if (restaurantId) {
      const savedCart = localStorage.getItem(`cart_${restaurantId}`);
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    }
  }, [restaurantId]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (restaurantId && cart.length > 0) {
      localStorage.setItem(`cart_${restaurantId}`, JSON.stringify(cart));
    } else if (restaurantId && cart.length === 0) {
      localStorage.removeItem(`cart_${restaurantId}`);
    }
  }, [cart, restaurantId]);

  const { data: restaurant, isLoading: restaurantLoading } = useQuery<Restaurant>({
    queryKey: ["/api/restaurants", restaurantId],
    enabled: !!restaurantId,
  });

  const { data: menuItems, isLoading: menuLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu-items", restaurantId],
    queryFn: async () => {
      const response = await fetch(`/api/menu-items/${restaurantId}`);
      if (!response.ok) throw new Error("Failed to fetch menu items");
      return response.json();
    },
    enabled: !!restaurantId,
  });

  const categories = menuItems
    ? ["all", ...new Set(menuItems.map((item) => item.category))]
    : ["all"];

  const filteredMenuItems = menuItems?.filter(
    (item) =>
      item.isAvailable &&
      (selectedCategory === "all" || item.category === selectedCategory)
  );

  const addToCart = (menuItem: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  const removeFromCart = (menuItemId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItemId);
      if (existing && existing.quantity > 1) {
        return prev.map((item) =>
          item.menuItem.id === menuItemId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter((item) => item.menuItem.id !== menuItemId);
    });
  };

  const getCartItemQuantity = (menuItemId: string) => {
    return cart.find((item) => item.menuItem.id === menuItemId)?.quantity || 0;
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (restaurantLoading) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-7xl mx-auto">
          <div className="h-8 w-32 bg-muted rounded mb-6 animate-pulse" />
          <div className="h-48 bg-muted rounded-lg mb-6 animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Restaurant not found</h2>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          
          {cartItemCount > 0 && (
            <Link href={`/checkout/${restaurantId}`}>
              <Button
                variant="default"
                className="gap-2"
                data-testid="button-view-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="font-semibold">
                  {cartItemCount} {cartItemCount === 1 ? "item" : "items"}
                </span>
                <span className="hidden sm:inline">
                  - ${(cartTotal / 100).toFixed(2)}
                </span>
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="relative">
        <div className="h-64 md:h-80 overflow-hidden">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {restaurant.name}
            </h1>
            <p className="text-white/90 mb-3">{restaurant.description}</p>
            
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-white/95 text-foreground border-0">
                <Star className="h-3 w-3 fill-primary text-primary mr-1" />
                <span className="font-semibold">{restaurant.rating}</span>
              </Badge>
              <Badge className="bg-white/95 text-foreground border-0">
                <Clock className="h-3 w-3 mr-1" />
                {restaurant.deliveryTime} mins
              </Badge>
              <Badge className="bg-white/95 text-foreground border-0">
                {restaurant.cuisine}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="mb-6">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="capitalize"
                data-testid={`tab-${category}`}
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={selectedCategory}>
            {menuLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
                ))}
              </div>
            ) : filteredMenuItems && filteredMenuItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMenuItems.map((item) => {
                  const quantity = getCartItemQuantity(item.id);
                  return (
                    <Card
                      key={item.id}
                      className="overflow-hidden hover-elevate"
                      data-testid={`card-menu-item-${item.id}`}
                    >
                      <div className="flex gap-4 p-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-2 mb-2">
                            <h3 className="font-semibold text-lg flex-1">
                              {item.name}
                            </h3>
                            {item.isVeg && (
                              <Badge
                                variant="secondary"
                                className="bg-green-100 text-green-700 border-green-200"
                              >
                                <Leaf className="h-3 w-3 mr-1" />
                                Veg
                              </Badge>
                            )}
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {item.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold">
                              ${(item.price / 100).toFixed(2)}
                            </span>
                            
                            {quantity === 0 ? (
                              <Button
                                size="sm"
                                onClick={() => addToCart(item)}
                                data-testid={`button-add-${item.id}`}
                              >
                                <Plus className="h-4 w-4 mr-1" />
                                Add
                              </Button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <Button
                                  size="icon"
                                  variant="outline"
                                  className="h-8 w-8"
                                  onClick={() => removeFromCart(item.id)}
                                  data-testid={`button-decrease-${item.id}`}
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span
                                  className="font-semibold min-w-[2rem] text-center"
                                  data-testid={`text-quantity-${item.id}`}
                                >
                                  {quantity}
                                </span>
                                <Button
                                  size="icon"
                                  variant="outline"
                                  className="h-8 w-8"
                                  onClick={() => addToCart(item)}
                                  data-testid={`button-increase-${item.id}`}
                                >
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  No items available in this category
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Cart Summary */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg p-4 md:hidden z-50">
          <Link href={`/checkout/${restaurantId}`}>
            <Button className="w-full h-12" size="lg" data-testid="button-checkout-mobile">
              <div className="flex items-center justify-between w-full">
                <span className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount} {cartItemCount === 1 ? "item" : "items"}
                </span>
                <span className="font-bold">${(cartTotal / 100).toFixed(2)}</span>
              </div>
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
