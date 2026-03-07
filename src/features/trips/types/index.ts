export interface Trip {
  id: string;
  title: string;
  description?: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  members: TripMember[];
  createdBy: string;
  createdAt: string;
}

export interface TripMember {
  id: string;
  userId: string;
  role: 'organizer' | 'member' | 'emergency_contact';
  name: string;
  avatarUrl?: string;
  lastKnownLocation?: TripLocation;
}

export interface TripLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: string;
}

export interface Announcement {
  id: string;
  tripId: string;
  message: string;
  authorId: string;
  createdAt: string;
}

export interface CreateTripRequest {
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  description?: string;
}
