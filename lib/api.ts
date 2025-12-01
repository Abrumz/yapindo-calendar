import axios from 'axios';
import { Event } from '@/component/types/types';

const api = axios.create({
    baseURL: 'https://api.npoint.io',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchEvents = async (): Promise<Event[]> => {
    try {
        const response = await api.get<Event[]>('/3ffc10b11b4dd82745be');
        return response.data;
    } catch (error) {
        console.error('Failed to fetch events:', error);
        throw error;
    }
};
