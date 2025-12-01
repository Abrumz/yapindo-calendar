'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Event } from '../types/types';
import { formatDate, formatTime } from '../utils/calendar-utils';

interface EventCardProps {
    event: Event;
}

export default function EventCard({ event }: EventCardProps) {
    const [imgSrc, setImgSrc] = useState(event.speaker.photo_url);

    const handleImageError = () => {

        setImgSrc('/images/person-icon.svg');
    };

    return (
        <div className="bg-transparent p-0 shadow-none hover:shadow-none hover:transform-none">
            <div className="mb-6">
                <span className="block text-[11px] font-bold tracking-[0.05em] text-black mb-2 uppercase">AVAILABLE ON</span>
                <h2 className="text-[40px] font-extrabold text-primary leading-[1.1]">{formatDate(new Date(event.date))}</h2>
            </div>

            <div className="flex items-center gap-4 mb-6">
                <Image
                    src={imgSrc}
                    alt={event.speaker.name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover border-2 border-white shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
                    onError={handleImageError}
                    unoptimized
                />
                <div className="flex-1">
                    <h3 className="text-base font-extrabold mb-[2px]">{event.speaker.name}</h3>
                    <p className="text-xs text-[#666]">{event.speaker.role}</p>
                </div>
            </div>

            <h1 className="text-[28px] font-extrabold leading-[1.2] mb-5">{event.name}</h1>

            <div className="flex items-center gap-2 text-sm font-medium mb-8 text-neutral">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4V8L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>{formatTime(event.date)}</span>
            </div>

            <a
                href={event.watchlist_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-auto min-w-[200px] px-8 py-4 bg-primary text-base border-none rounded-full text-sm font-bold tracking-[0.05em] text-center no-underline cursor-pointer transition-all duration-300 shadow-[0_10px_20px_rgba(255,8,49,0.2)] hover:bg-[#d90628] hover:-translate-y-[2px] hover:shadow-[0_15px_30px_rgba(255,8,49,0.3)]"
            >
                JOIN WATCHLIST
            </a>
        </div>
    );
}
