import { apiClient } from '@/core/api/api-client';
import { ENDPOINTS } from '@/core/api/endpoints';

export interface ChatbotResponse {
  response: string;
}

export const chatbotApi = {
  async sendMessage(message: string): Promise<ChatbotResponse> {
    return apiClient.post<ChatbotResponse>(ENDPOINTS.chatbot, { message });
  },
};
