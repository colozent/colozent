/** Single source of truth for the public business address + map links. */
export const BUSINESS_ADDRESS_LINES = [
  "#401, Marvin Leather Experience Centre, 3rd Floor",
  "13th Cross, Wilson Garden, Hosur Main Road",
  "Bangalore, Karnataka",
];

export const BUSINESS_ADDRESS_QUERY = BUSINESS_ADDRESS_LINES.join(", ");

export const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  BUSINESS_ADDRESS_QUERY,
)}`;

export const GOOGLE_MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  BUSINESS_ADDRESS_QUERY,
)}&output=embed`;

export const SALES_EMAIL = "sales@colozent.com";
