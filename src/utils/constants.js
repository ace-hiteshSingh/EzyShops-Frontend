export const API_BASE_URL = "http://localhost:5001";

export const APP_NAME = "EzyShops";

export const CURRENCY = "₹";

export const ITEMS_PER_PAGE = 8;

export const DEFAULT_PROFILE_IMAGE =
  "https://ui-avatars.com/api/?background=6366F1&color=ffffff&name=User";

export const SORT_OPTIONS = [

  {
    label: "Latest",
    value: "latest",
  },

  {
    label: "Price: Low to High",
    value: "priceLow",
  },

  {
    label: "Price: High to Low",
    value: "priceHigh",
  },

  {
    label: "Highest Rated",
    value: "rating",
  },

];

export const ORDER_STATUS = {

  PENDING: "Pending",

  CONFIRMED: "Confirmed",

  SHIPPED: "Shipped",

  DELIVERED: "Delivered",

  CANCELLED: "Cancelled",

};

export const PAYMENT_METHODS = [

  "Cash on Delivery",

  "UPI",

  "Credit Card",

  "Debit Card",

  "Net Banking",

];

export const NAV_LINKS = [

  {
    title: "Home",
    path: "/",
  },

  {
    title: "Products",
    path: "/products",
  },

  {
    title: "Categories",
    path: "/categories",
  },

  {
    title: "Wishlist",
    path: "/wishlist",
  },

  {
    title: "Orders",
    path: "/orders",
  },

];