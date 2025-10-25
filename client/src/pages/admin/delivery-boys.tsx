import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Users, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertDeliveryBoySchema, type DeliveryBoy, type InsertDeliveryBoy } from "@shared/schema";

export default function AdminDeliveryBoys() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBoy, setEditingBoy] = useState<DeliveryBoy | null>(null);
  const { toast } = useToast();

  const { data: deliveryBoys, isLoading } = useQuery<DeliveryBoy[]>({
    queryKey: ["/api/delivery-boys"],
  });

  const form = useForm<InsertDeliveryBoy>({
    resolver: zodResolver(insertDeliveryBoySchema),
    defaultValues: {
      name: "",
      phone: "",
      isAvailable: true,
      currentOrders: 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertDeliveryBoy) => {
      return await apiRequest("POST", "/api/delivery-boys", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/delivery-boys"] });
      toast({ title: "Delivery boy added successfully" });
      setIsDialogOpen(false);
      form.reset();
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertDeliveryBoy> }) => {
      return await apiRequest("PATCH", `/api/delivery-boys/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/delivery-boys"] });
      toast({ title: "Delivery boy updated successfully" });
      setIsDialogOpen(false);
      setEditingBoy(null);
      form.reset();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/delivery-boys/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/delivery-boys"] });
      toast({ title: "Delivery boy deleted successfully" });
    },
  });

  const onSubmit = (data: InsertDeliveryBoy) => {
    if (editingBoy) {
      updateMutation.mutate({ id: editingBoy.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (boy: DeliveryBoy) => {
    setEditingBoy(boy);
    form.reset(boy);
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingBoy(null);
    form.reset({
      name: "",
      phone: "",
      isAvailable: true,
      currentOrders: 0,
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Delivery Boys</h1>
          <p className="text-muted-foreground">
            Manage your delivery team
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddNew} data-testid="button-add-delivery-boy">
              <Plus className="h-4 w-4 mr-2" />
              Add Delivery Boy
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingBoy ? "Edit Delivery Boy" : "Add New Delivery Boy"}
              </DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Full name" {...field} data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Phone number" {...field} data-testid="input-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="isAvailable"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border p-4">
                      <div>
                        <FormLabel>Available for Delivery</FormLabel>
                        <p className="text-sm text-muted-foreground">
                          Can accept new orders
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-available"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    data-testid="button-submit"
                  >
                    {editingBoy ? "Update" : "Create"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      ) : deliveryBoys && deliveryBoys.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliveryBoys.map((boy) => (
            <Card key={boy.id} data-testid={`card-delivery-boy-${boy.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary text-xl font-bold">
                      {boy.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle>{boy.name}</CardTitle>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <Phone className="h-3 w-3" />
                        {boy.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status:</span>
                  <Badge variant={boy.isAvailable ? "default" : "secondary"}>
                    {boy.isAvailable ? "Available" : "Unavailable"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Orders:</span>
                  <span className="font-semibold">{boy.currentOrders}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleEdit(boy)}
                    data-testid={`button-edit-${boy.id}`}
                  >
                    <Pencil className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteMutation.mutate(boy.id)}
                    data-testid={`button-delete-${boy.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No delivery boys yet</h3>
            <p className="text-muted-foreground mb-6">
              Add delivery boys to handle orders
            </p>
            <Button onClick={handleAddNew}>
              <Plus className="h-4 w-4 mr-2" />
              Add Delivery Boy
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
