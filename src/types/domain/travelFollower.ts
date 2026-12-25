export interface TravelFollower {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  status: "pending" | "accepted" | "denied";
  trip?: { destination: string; currentStop?: string; status: string; departureTime: string };
}
