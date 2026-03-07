import apiClient from '@services/api/client';

interface SosPayload {
  tripId?: string;
  latitude: number;
  longitude: number;
  message?: string;
}

interface SosResponse {
  incidentId: string;
  status: string;
}

export const safetyApi = {
  /** POST /sos */
  triggerSos: async (payload: SosPayload): Promise<SosResponse> => {
    const { data } = await apiClient.post<SosResponse>('/sos', payload);
    return data;
  },
};
