export interface ParkingLocation {
  id: string;
  name: string;
  area: string;
  type: "garage" | "paid street parking";
  totalSpaces: number;
  availableSpaces: number;
  lastUpdated: string;
}
