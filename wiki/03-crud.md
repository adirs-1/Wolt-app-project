# Restaurants, Dishes & Orders

This page documents all create, edit, and delete operations available in the mobile app.

---

## Restaurants

### Browse Restaurants (Home Screen)

The **Discover tab** (home screen) loads all restaurants from the server and organises them into three sections:

- **Promoted** — restaurants marked as featured
- **Near You** — sorted by distance from the user's saved location using a formaula called "Haversine formula".
- **All Restaurants** — full list with category filter tabs (Pizza, Sushi, Burgers, etc.)

Tapping a restaurant opens its menu page.

> **Screenshot placeholder:** Home screen showing restaurant sections

---

### Create a Restaurant (Owner only)

Only users registered as **Restaurant Owners** can create restaurants.

**From the Home screen:**
1. Tap the **+** floating action button (bottom right)
2. Fill in the restaurant form:

| Field | Required |
|-------|----------|
| Name | Yes |
| Description | No |
| Category | Yes (select from list) |
| Image | No (select from gallery) |
| Latitude / Longitude | Yes |
| Promoted | No (toggle) |

3. Tap **Save** — the restaurant is created via `POST /api/restaurants` and appears on the home screen immediately

**From My Restaurants page:**
1. Tap the **My Restaurants** link in the Account tab
2. Tap the **+** floating action button

> **Screenshot placeholder:** Restaurant creation form
>
> **Screenshot placeholder:** Newly created restaurant on the home screen

---

### Edit a Restaurant (Owner only)

Owners see **Edit** and **Delete** buttons on their restaurant cards.

1. Tap **Edit** on a restaurant card (Home screen or My Restaurants page)
2. The restaurant form opens pre-filled with current values
3. Modify any fields
4. Tap **Save** — sends `PATCH /api/restaurants/:id`

> **Screenshot placeholder:** Edit restaurant form with pre-filled data

---

### Delete a Restaurant (Owner only)

1. Tap **Delete** on a restaurant card
2. A confirmation modal appears: `"Delete [name] and all its menu items? This cannot be undone."`
3. Tap **Delete** to confirm — sends `DELETE /api/restaurants/:id`
4. The restaurant and **all its menu items** are permanently removed

> **Screenshot placeholder:** Delete confirmation modal

---

## Menu Items (Dishes)

### View Menu

Tapping a restaurant from the home screen opens the **Restaurant Menu page**, which shows:
- Restaurant banner image, name, description, and location
- Distance from the user (if logged in)
- Full list of menu items with image, name, description, and price
- **Add to Cart** button on each item

> **Screenshot placeholder:** Restaurant menu page

---

### Add a Menu Item (Owner only)

On the restaurant menu page, owners see an **+ Add item** button in the menu header.

1. Tap **+ Add item**
2. Fill in the product form:

| Field | Required |
|-------|----------|
| Name | Yes |
| Description | No |
| Price | Yes |
| Image | No |

3. Tap **Save** — sends `POST /api/restaurants/:id/products`

> **Screenshot placeholder:** Add product form

---

### Edit a Menu Item (Owner only)

1. On the menu page, tap the **Edit** button on a product card
2. The form opens pre-filled with current values
3. Modify fields and tap **Save** — sends `PATCH /api/restaurants/:id/products/:pId`

> **Screenshot placeholder:** Edit product form

---

### Delete a Menu Item (Owner only)

1. Tap the **Delete** button on a product card
2. A confirmation modal appears: `"Delete [product name]? This cannot be undone."`
3. Tap **Delete** to confirm — sends `DELETE /api/restaurants/:id/products/:pId`

> **Screenshot placeholder:** Product delete confirmation

---

## Cart & Placing Orders

### Adding Items to Cart

1. From any restaurant menu page, tap **Add to Cart** on a product
2. The cart badge (bottom right) shows the item count
3. Tapping products from a **different restaurant** prompts to clear the existing cart first

### Viewing the Cart

Tap the **View cart** floating button to open the cart modal:
- List of items with name, quantity, and price
- Total price
- Delivery location (auto-filled from user's saved location)
- **Place Order** button

> **Screenshot placeholder:** Cart modal with items

### Placing an Order

1. Review items in the cart modal
2. Verify the delivery location
3. Tap **Place Order** — sends `POST /api/orders` with:
   - Item list (productId, name, quantity, price)
   - Total price
   - Restaurant ID
   - Delivery coordinates
4. Cart is cleared and a success message is shown

> Users who are not logged in see a **"Login Required"** prompt instead

> **Screenshot placeholder:** Successful order placement

---

## Order History

### View Orders

The **Orders tab** shows all past orders for the logged-in user.

Each order card displays:
- Order ID
- Restaurant name
- Items ordered with quantities
- Total price
- Delivery coordinates

Orders are fetched from `GET /api/orders` and shown newest first.

> **Screenshot placeholder:** Orders tab with order history

---

### Delete an Order

1. Tap the **Delete** button on an order card
2. A confirmation modal appears
3. Tap **Delete** to confirm — sends `DELETE /api/orders/:id`
4. The order is removed from the list

> **Screenshot placeholder:** Order delete confirmation

---

## Profile & Location

### Edit Profile (Account Tab)

Logged-in users can update their profile from the **Account tab**:

| Field | Notes |
|-------|-------|
| Name | Required |
| Phone | Israeli format required |
| Profile Image | Select from gallery, tap avatar to preview |
| Location (Lat/Lng) | Used for distance calculations |
| Password | Optional — leave blank to keep current |

Tap **Edit** → modify fields → tap **Save Changes** — sends `PATCH /api/users/:id`.

> **Screenshot placeholder:** Account edit screen

---

### Edit Delivery Location (Header Pill)

When logged in, a location pill appears in the top header next to the Wolt logo showing the user's current city or coordinates.

1. Tap the location pill
2. A modal opens with Latitude and Longitude fields
3. A live preview shows the resolved city name as you type
4. Tap **Save** — updates the location via `PATCH /api/users/:id`
5. The header pill and restaurant distance badges update immediately

> **Screenshot placeholder:** Location edit modal with city preview

---

## Search

The **Search tab** allows searching across both restaurants and menu items simultaneously.

1. Type a search query in the search bar
2. Results are returned from `GET /api/search/:query`
3. Results are split into two sections: **Restaurants** and **Dishes**
4. Tap a restaurant to open its menu page
5. Tap a dish to view it in context (with an add-to-cart option)

Search is case-insensitive and matches against names and descriptions.

> **Screenshot placeholder:** Search results showing restaurants and dishes
