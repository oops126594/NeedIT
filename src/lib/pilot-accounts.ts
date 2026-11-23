export const PILOT_PASSWORD = process.env.PILOT_PASSWORD || "Store-merchant-1";

export const PILOT_ADMIN = {
  email: process.env.PILOT_ADMIN_EMAIL || "admin@needit.test",
  password: process.env.PILOT_ADMIN_PASSWORD || "Admin-needit-1",
  name: "NEEDIT Admin",
};

export const PILOT_MERCHANT = {
  email: process.env.PILOT_MERCHANT_EMAIL || "merchant.farah@needit.test",
  password: PILOT_PASSWORD,
  name: "Farah Merchant",
  storeId: "farah",
};

export const PILOT_COURIERS = [
  {
    id: "courier-bayan",
    email: process.env.PILOT_COURIER_BAYAN_EMAIL || "courier.bayan@needit.test",
    password: PILOT_PASSWORD,
    name: "Bayan Al Harbi",
    phone: "0551112233",
  },
  {
    id: "courier-fahad",
    email: process.env.PILOT_COURIER_FAHAD_EMAIL || "courier.fahad@needit.test",
    password: PILOT_PASSWORD,
    name: "Fahad Al Otaibi",
    phone: "0554445566",
  },
] as const;
