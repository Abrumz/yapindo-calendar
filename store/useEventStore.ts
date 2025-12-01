import { create } from 'zustand';
import { Event } from '@/component/types/types';
import { fetchEvents as fetchEventsApi } from '@/lib/api';

interface EventStore {
    events: Event[];
    loading: boolean;
    error: string | null;
    fetchEvents: () => Promise<void>;
}

export const useEventStore = create<EventStore>((set) => ({
    events: [],
    loading: false,
    error: null,
    fetchEvents: async () => {
        set({ loading: true, error: null });
        try {
            const events = await fetchEventsApi();
            set({ events, loading: false });
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Failed to fetch events',
                loading: false
            });
        }
    },
}));
