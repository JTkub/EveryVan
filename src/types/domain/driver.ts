export interface DriverReview {
  rating: number;
  comment: string;
  date: string;
  passengerName: string;
}

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  licenseNo: string;
  phone: string;
  rating: number;
  reviews: DriverReview[];
}
