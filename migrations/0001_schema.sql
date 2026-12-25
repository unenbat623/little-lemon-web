-- Prices are whole Mongolian tugrik.
CREATE TABLE menu_items (
  id TEXT PRIMARY KEY,
  nameMN TEXT NOT NULL,
  nameEN TEXT NOT NULL,
  description TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price > 0),
  image TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('APPETIZER', 'MAIN', 'DESSERT', 'DRINK')),
  isAvailable INTEGER NOT NULL DEFAULT 1,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COOKING', 'DELIVERED', 'CANCELLED')),
  totalAmount INTEGER NOT NULL,
  paymentMethod TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
CREATE INDEX orders_by_date ON orders(createdAt DESC);

CREATE TABLE order_items (
  id TEXT PRIMARY KEY,
  orderId TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menuItemId TEXT NOT NULL REFERENCES menu_items(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  priceAtTime INTEGER NOT NULL
);
CREATE INDEX order_items_by_order ON order_items(orderId);

CREATE TABLE reservations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  guests INTEGER NOT NULL CHECK (guests BETWEEN 1 AND 10),
  status TEXT NOT NULL DEFAULT 'CONFIRMED' CHECK (status IN ('CONFIRMED', 'CANCELLED', 'ATTENDED')),
  createdAt TEXT NOT NULL
);
CREATE INDEX reservations_by_date ON reservations(createdAt DESC);
