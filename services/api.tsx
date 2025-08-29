import axios from 'axios';

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

const BASE_URL = 'http://10.236.144.239:8000';

class ApiService {
  static accessToken: string | null = null;

  static async login(username: string, password: string): Promise<boolean> {
    try {
      const response = await axios.post(`${BASE_URL}/auth/jwt/create/`, { username, password });
      ApiService.accessToken = response.data.access;
      return true;
    } catch (error: any) {
      console.log('Login error:', error.response?.data || error.message);
      return false;
    }
  }

  static async getUserProfile(): Promise<UserProfile | null> {
    if (!ApiService.accessToken) return null;
    try {
      const response = await axios.get(`${BASE_URL}/auth/users/me/`, {
        headers: { Authorization: `JWT ${ApiService.accessToken}` },
      });
      return response.data as UserProfile;
    } catch (error: any) {
      console.log('Profile fetch error:', error.response?.data || error.message);
      return null;
    }
  }
}

export default ApiService;
