export interface Speaker {
    name: string;
    role: string;
    photo_url: string;
}

export interface Event {
    id: string;
    date: string;
    name: string;
    speaker: Speaker;
    watchlist_url: string;
}

export interface CalendarDay {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
    hasEvent: boolean;
}
