import { storage } from "./storage";

export async function seedData() {
  // Check if data already exists
  const existingRestaurants = await storage.getRestaurants();
  if (existingRestaurants.length > 0) {
    return; // Data already seeded
  }

  console.log("Seeding database with sample data...");

  // Create restaurants
  const pizzaPalace = await storage.createRestaurant({
    name: "Pizza Palace",
    description: "Authentic Italian pizzas made with fresh ingredients and traditional recipes",
    cuisine: "Italian",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop",
    rating: "4.5",
    deliveryTime: 30,
    minimumOrder: 500,
    isActive: true,
  });

  const burgerHaven = await storage.createRestaurant({
    name: "Burger Haven",
    description: "Juicy gourmet burgers and crispy fries that will make your taste buds dance",
    cuisine: "American",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
    rating: "4.3",
    deliveryTime: 25,
    minimumOrder: 400,
    isActive: true,
  });

  const spiceCurry = await storage.createRestaurant({
    name: "Spice & Curry",
    description: "Aromatic Indian curries and tandoori specialties with authentic spices",
    cuisine: "Indian",
    imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop",
    rating: "4.7",
    deliveryTime: 35,
    minimumOrder: 600,
    isActive: true,
  });

  // Create menu items for Pizza Palace
  await storage.createMenuItem({
    restaurantId: pizzaPalace.id,
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, fresh mozzarella, and basil",
    price: 1200,
    imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=400&fit=crop",
    category: "Pizzas",
    isVeg: true,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: pizzaPalace.id,
    name: "Pepperoni Pizza",
    description: "Loaded with pepperoni, mozzarella cheese, and tomato sauce",
    price: 1400,
    imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=400&fit=crop",
    category: "Pizzas",
    isVeg: false,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: pizzaPalace.id,
    name: "Garlic Bread",
    description: "Crispy bread topped with garlic butter and herbs",
    price: 400,
    imageUrl: "https://images.unsplash.com/photo-1619985632461-f33748ef8f3e?w=400&h=400&fit=crop",
    category: "Appetizers",
    isVeg: true,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: pizzaPalace.id,
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
    price: 600,
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop",
    category: "Desserts",
    isVeg: true,
    isAvailable: true,
  });

  // Create menu items for Burger Haven
  await storage.createMenuItem({
    restaurantId: burgerHaven.id,
    name: "Classic Cheeseburger",
    description: "Beef patty with cheddar cheese, lettuce, tomato, and special sauce",
    price: 800,
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop",
    category: "Burgers",
    isVeg: false,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: burgerHaven.id,
    name: "Veggie Burger",
    description: "Grilled vegetable patty with fresh veggies and tangy sauce",
    price: 700,
    imageUrl: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=400&fit=crop",
    category: "Burgers",
    isVeg: true,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: burgerHaven.id,
    name: "French Fries",
    description: "Crispy golden fries with a sprinkle of salt",
    price: 300,
    imageUrl: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&h=400&fit=crop",
    category: "Sides",
    isVeg: true,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: burgerHaven.id,
    name: "Chocolate Milkshake",
    description: "Rich and creamy chocolate milkshake topped with whipped cream",
    price: 500,
    imageUrl: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
  });

  // Create menu items for Spice & Curry
  await storage.createMenuItem({
    restaurantId: spiceCurry.id,
    name: "Butter Chicken",
    description: "Tender chicken in a creamy tomato-based curry sauce",
    price: 1100,
    imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=400&fit=crop",
    category: "Mains",
    isVeg: false,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: spiceCurry.id,
    name: "Paneer Tikka Masala",
    description: "Grilled cottage cheese in a rich and spicy tomato gravy",
    price: 950,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop",
    category: "Mains",
    isVeg: true,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: spiceCurry.id,
    name: "Garlic Naan",
    description: "Soft Indian bread topped with garlic and butter",
    price: 250,
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop",
    category: "Breads",
    isVeg: true,
    isAvailable: true,
  });

  await storage.createMenuItem({
    restaurantId: spiceCurry.id,
    name: "Gulab Jamun",
    description: "Sweet dumplings soaked in rose-flavored sugar syrup",
    price: 400,
    imageUrl: "https://images.unsplash.com/photo-1589119908995-c6c8f1c2e932?w=400&h=400&fit=crop",
    category: "Desserts",
    isVeg: true,
    isAvailable: true,
  });

  // Create delivery boys
  await storage.createDeliveryBoy({
    name: "John Smith",
    phone: "+1234567890",
    isAvailable: true,
    currentOrders: 0,
  });

  await storage.createDeliveryBoy({
    name: "Mike Johnson",
    phone: "+1234567891",
    isAvailable: true,
    currentOrders: 0,
  });

  await storage.createDeliveryBoy({
    name: "Sarah Williams",
    phone: "+1234567892",
    isAvailable: false,
    currentOrders: 1,
  });

  console.log("✓ Database seeded successfully!");
  console.log(`  - ${3} restaurants created`);
  console.log(`  - ${12} menu items created`);
  console.log(`  - ${3} delivery boys created`);
}
