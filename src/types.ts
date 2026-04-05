export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  category: string;
  image: string;
  description: string;
  trending?: boolean;
}

export interface CartItem {
  id: string;
  eventId: string;
  eventTitle: string;
  section: string;
  row: string;
  seat: string;
  price: number;
}
