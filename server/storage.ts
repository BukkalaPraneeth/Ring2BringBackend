import {
  type Restaurant,
  type InsertRestaurant,
  type MenuItem,
  type InsertMenuItem,
  type Customer,
  type InsertCustomer,
  type DeliveryBoy,
  type InsertDeliveryBoy,
  type Order,
  type InsertOrder,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Restaurants
  getRestaurants(): Promise<Restaurant[]>;
  getRestaurant(id: string): Promise<Restaurant | undefined>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  updateRestaurant(id: string, data: Partial<InsertRestaurant>): Promise<Restaurant | undefined>;
  deleteRestaurant(id: string): Promise<boolean>;

  // Menu Items
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  getMenuItemsByRestaurant(restaurantId: string): Promise<MenuItem[]>;
  createMenuItem(menuItem: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, data: Partial<InsertMenuItem>): Promise<MenuItem | undefined>;
  deleteMenuItem(id: string): Promise<boolean>;

  // Customers
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByPhone(phone: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;

  // Delivery Boys
  getDeliveryBoys(): Promise<DeliveryBoy[]>;
  getDeliveryBoy(id: string): Promise<DeliveryBoy | undefined>;
  createDeliveryBoy(deliveryBoy: InsertDeliveryBoy): Promise<DeliveryBoy>;
  updateDeliveryBoy(id: string, data: Partial<InsertDeliveryBoy>): Promise<DeliveryBoy | undefined>;
  deleteDeliveryBoy(id: string): Promise<boolean>;

  // Orders
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: Omit<InsertOrder, "items"> & { items: any[] }): Promise<Order>;
  updateOrder(id: string, data: Partial<Omit<Order, "id" | "createdAt">>): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private restaurants: Map<string, Restaurant>;
  private menuItems: Map<string, MenuItem>;
  private customers: Map<string, Customer>;
  private deliveryBoys: Map<string, DeliveryBoy>;
  private orders: Map<string, Order>;

  constructor() {
    this.restaurants = new Map();
    this.menuItems = new Map();
    this.customers = new Map();
    this.deliveryBoys = new Map();
    this.orders = new Map();
  }

  // Restaurant methods
  async getRestaurants(): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values());
  }

  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    return this.restaurants.get(id);
  }

  async createRestaurant(insertRestaurant: InsertRestaurant): Promise<Restaurant> {
    const id = randomUUID();
    const restaurant: Restaurant = { ...insertRestaurant, id };
    this.restaurants.set(id, restaurant);
    return restaurant;
  }

  async updateRestaurant(id: string, data: Partial<InsertRestaurant>): Promise<Restaurant | undefined> {
    const restaurant = this.restaurants.get(id);
    if (!restaurant) return undefined;
    
    const updated = { ...restaurant, ...data };
    this.restaurants.set(id, updated);
    return updated;
  }

  async deleteRestaurant(id: string): Promise<boolean> {
    return this.restaurants.delete(id);
  }

  // Menu Item methods
  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async getMenuItemsByRestaurant(restaurantId: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      (item) => item.restaurantId === restaurantId
    );
  }

  async createMenuItem(insertMenuItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const menuItem: MenuItem = { ...insertMenuItem, id };
    this.menuItems.set(id, menuItem);
    return menuItem;
  }

  async updateMenuItem(id: string, data: Partial<InsertMenuItem>): Promise<MenuItem | undefined> {
    const menuItem = this.menuItems.get(id);
    if (!menuItem) return undefined;
    
    const updated = { ...menuItem, ...data };
    this.menuItems.set(id, updated);
    return updated;
  }

  async deleteMenuItem(id: string): Promise<boolean> {
    return this.menuItems.delete(id);
  }

  // Customer methods
  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async getCustomerByPhone(phone: string): Promise<Customer | undefined> {
    return Array.from(this.customers.values()).find(
      (customer) => customer.phone === phone
    );
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = { ...insertCustomer, id };
    this.customers.set(id, customer);
    return customer;
  }

  // Delivery Boy methods
  async getDeliveryBoys(): Promise<DeliveryBoy[]> {
    return Array.from(this.deliveryBoys.values());
  }

  async getDeliveryBoy(id: string): Promise<DeliveryBoy | undefined> {
    return this.deliveryBoys.get(id);
  }

  async createDeliveryBoy(insertDeliveryBoy: InsertDeliveryBoy): Promise<DeliveryBoy> {
    const id = randomUUID();
    const deliveryBoy: DeliveryBoy = { ...insertDeliveryBoy, id };
    this.deliveryBoys.set(id, deliveryBoy);
    return deliveryBoy;
  }

  async updateDeliveryBoy(id: string, data: Partial<InsertDeliveryBoy>): Promise<DeliveryBoy | undefined> {
    const deliveryBoy = this.deliveryBoys.get(id);
    if (!deliveryBoy) return undefined;
    
    const updated = { ...deliveryBoy, ...data };
    this.deliveryBoys.set(id, updated);
    return updated;
  }

  async deleteDeliveryBoy(id: string): Promise<boolean> {
    return this.deliveryBoys.delete(id);
  }

  // Order methods
  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(orderData: Omit<InsertOrder, "items"> & { items: any[] }): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      id,
      customerId: orderData.customerId,
      restaurantId: orderData.restaurantId,
      deliveryBoyId: orderData.deliveryBoyId || null,
      items: JSON.stringify(orderData.items),
      totalAmount: orderData.totalAmount,
      status: orderData.status,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      customerAddress: orderData.customerAddress,
      notes: orderData.notes || null,
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrder(id: string, data: Partial<Omit<Order, "id" | "createdAt">>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    
    const updated = { ...order, ...data };
    this.orders.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
