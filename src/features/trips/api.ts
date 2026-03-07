import apiClient from '@services/api/client';
import type { Trip, Announcement, TripLocation, CreateTripRequest } from '@features/trips/types';

export const tripsApi = {
  /** GET /trips */
  getTrips: async (): Promise<Trip[]> => {
    const { data } = await apiClient.get<Trip[]>('/trips');
    return data;
  },

  /** GET /trips/:id */
  getTripById: async (id: string): Promise<Trip> => {
    const { data } = await apiClient.get<Trip>(`/trips/${id}`);
    return data;
  },

  /** POST /trips */
  createTrip: async (payload: CreateTripRequest): Promise<Trip> => {
    const { data } = await apiClient.post<Trip>('/trips', payload);
    return data;
  },

  /** POST /trips/:id/location */
  updateLocation: async (id: string, location: Omit<TripLocation, 'timestamp'>): Promise<void> => {
    await apiClient.post(`/trips/${id}/location`, location);
  },

  /** GET /trips/:id/announcements */
  getAnnouncements: async (id: string): Promise<Announcement[]> => {
    const { data } = await apiClient.get<Announcement[]>(`/trips/${id}/announcements`);
    return data;
  },

  /** POST /trips/:id/announcements */
  createAnnouncement: async (id: string, message: string): Promise<Announcement> => {
    const { data } = await apiClient.post<Announcement>(`/trips/${id}/announcements`, { message });
    return data;
  },
};
