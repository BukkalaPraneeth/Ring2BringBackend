# Ring2Bring Design Guidelines

## Design Approach

**Reference-Based Approach** drawing inspiration from leading food delivery platforms (Zomato, Swiggy, UberEats) for customer-facing interfaces, combined with clean dashboard patterns for admin/delivery interfaces.

**Core Principle**: Create a familiar yet streamlined experience that emphasizes food imagery, quick ordering, and efficient management for a local-scale operation.

---

## Typography

**Font Families**: 
- Primary: Inter or DM Sans (clean, modern sans-serif via Google Fonts)
- Accent: Poppins (for headings and CTAs)

**Hierarchy**:
- Hero Headlines: 4xl to 6xl, bold weight (600-700)
- Section Titles: 3xl to 4xl, semibold (600)
- Restaurant Names: xl to 2xl, semibold
- Menu Item Names: base to lg, medium weight (500)
- Body Text: sm to base, regular (400)
- Price Tags: lg to xl, bold
- Badges/Labels: xs to sm, medium weight

---

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, and 16 for consistency.
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-4 to gap-6
- Grid gaps: gap-6 to gap-8

**Container Strategy**:
- Full-width hero: w-full with inner max-w-7xl
- Content sections: max-w-6xl mx-auto
- Form containers: max-w-2xl

---

## Component Library

### Customer Interface

**Navigation**:
- Sticky header with app logo, location selector, search bar, and cart icon
- Mobile: Hamburger menu with slide-out drawer
- Search bar with autocomplete suggestions

**Hero Section**:
- Full-width banner (h-96 to h-screen on desktop, h-64 on mobile)
- Search-focused layout: large search input with restaurant/cuisine filters
- Background: High-quality food delivery imagery (delivery person on bike, happy customer receiving food)
- Overlay with subtle gradient for text readability
- CTA buttons with blurred backgrounds

**Restaurant Grid**:
- Masonry/Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Restaurant cards with:
  - Featured image (aspect-ratio-video, 16:9)
  - Restaurant name, cuisine tags, rating badge
  - Delivery time estimate, minimum order value
  - Hover effect: subtle scale transform

**Menu Display**:
- Two-column layout on desktop (menu categories sidebar + items grid)
- Single column on mobile with sticky category tabs
- Menu item cards:
  - Horizontal layout with food thumbnail (square, 80x80 to 100x100)
  - Item name, description (truncated), price
  - Add to cart button with quantity stepper
  - Customization tags (veg/non-veg indicators)

**Cart & Checkout**:
- Sliding cart panel (right side on desktop, bottom sheet on mobile)
- Item list with quantity controls and remove option
- Bill summary with itemized breakdown
- Delivery address selection with saved addresses
- Payment method selection
- Order notes textarea

**Order Tracking**:
- Progress stepper showing order stages
- Live delivery status with estimated time
- Delivery boy contact information
- Map integration placeholder (<!-- MAP: Delivery tracking -->)

### Admin Dashboard

**Layout**:
- Sidebar navigation (w-64 on desktop, collapsible on tablet)
- Main content area with breadcrumb navigation
- Dashboard metrics cards in grid-cols-1 md:grid-cols-2 lg:grid-cols-4

**Restaurant Management**:
- Table view with search, filter, sort functionality
- Add/Edit forms in modal overlays
- Image upload zones for restaurant and menu items
- Bulk actions toolbar

**Order Management**:
- Kanban board view (columns for each order status)
- Order cards with restaurant, customer, items summary
- Quick action buttons (assign delivery, update status)
- Detailed order modal with full information

**Delivery Boy Dashboard**:
- Active orders list with priority indicators
- Accept/Reject action buttons
- Simple status update controls
- Customer contact information

---

## Interactions & States

**Buttons**:
- Primary CTAs: Large, rounded (rounded-lg to rounded-xl), bold text
- Secondary actions: Outlined style with border
- Icon buttons: Circular for actions (shopping cart, favorites)
- Disabled states: Reduced opacity

**Cards**:
- Elevation: subtle shadow (shadow-sm to shadow-md)
- Hover: Slight elevation increase (shadow-lg)
- Active/Selected: Border highlight

**Forms**:
- Input fields: rounded borders (rounded-lg), adequate padding (p-3 to p-4)
- Focus states: Ring outline for accessibility
- Error states: Red accent with error message below
- Success states: Green checkmark indicator

**Loading States**:
- Skeleton screens for restaurant/menu loading
- Spinner for cart actions and form submissions
- Progress bars for order status updates

---

## Images

**Required Images**:
1. **Hero Background**: High-quality photo of food delivery scene (1920x1080+) - delivery person on bike with food bag, vibrant and energetic
2. **Restaurant Cards**: Each restaurant needs a featured photo (800x600 minimum) - storefront or signature dish
3. **Menu Items**: Food photography for each dish (400x400 minimum) - well-lit, appetizing presentation
4. **Empty States**: Illustrations for empty cart, no orders, no restaurants
5. **Delivery Boy Avatars**: Profile photos or placeholder icons

**Image Treatment**:
- Rounded corners (rounded-lg to rounded-xl) for all food/restaurant images
- Aspect ratio maintenance to prevent distortion
- Lazy loading for performance
- Placeholder shimmer effect during load

---

## Responsive Breakpoints

- Mobile: Base styles, single column layouts
- Tablet (md:): 2-column grids, expanded navigation
- Desktop (lg:): 3-4 column grids, full sidebar, hover interactions
- Large Desktop (xl:): Max container widths, optimal spacing

---

## Accessibility

- Keyboard navigation for all interactive elements
- ARIA labels for icon-only buttons
- Focus indicators on all form fields
- Sufficient contrast ratios
- Screen reader announcements for cart updates and order status changes

---

## Special Considerations

**Local Focus**: Highlight local restaurant partnerships with badges, feature local favorites prominently

**Simplified Checkout**: Minimize steps given small-scale operation - quick address selection, simple payment flow

**Admin Efficiency**: Prioritize quick order assignment and status updates with minimal clicks

**Mobile-First**: Most customers will order via mobile - optimize for thumb-friendly touch targets and vertical scrolling