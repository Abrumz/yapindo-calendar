'use client';

import { useState } from 'react';
import CalendarGrid from './CalendarGrid';
import MonthYearModal from './MonthYearModal';
import { Event } from '../types/types';
import { getMonthName } from '../utils/calendar-utils';

interface CalendarProps {
    year: number;
    month: number;
    selectedDate: Date;
    events: Event[];
    onDateSelect: (date: Date) => void;
    onMonthYearChange: (year: number, month: number) => void;
}

export default function Calendar({
    year,
    month,
    selectedDate,
    events,
    onDateSelect,
    onMonthYearChange
}: CalendarProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePrevMonth = () => {
        const newMonth = month === 0 ? 11 : month - 1;
        const newYear = month === 0 ? year - 1 : year;
        onMonthYearChange(newYear, newMonth);
    };

    const handleNextMonth = () => {
        const newMonth = month === 11 ? 0 : month + 1;
        const newYear = month === 11 ? year + 1 : year;
        onMonthYearChange(newYear, newMonth);
    };

    const handleYearChange = (newYear: number) => {
        onMonthYearChange(newYear, month);
    };

    const handleMonthSelect = (newMonth: number) => {
        onMonthYearChange(year, newMonth);
    };

    return (
        <div className="w-full font-calendar">
            <div className="flex justify-between items-center mb-6 bg-transparent p-0">
                <button
                    className="text-base font-bold text-neutral bg-[#F0F0F0] border-none rounded-lg cursor-pointer px-6 py-3 transition-all duration-300 min-w-[180px] text-center hover:text-primary hover:bg-[#E0E0E0] font-calendar"
                    onClick={() => setIsModalOpen(true)}
                >
                    {getMonthName(month)} {year}
                </button>

                <div className="flex gap-4">
                    <button
                        className="w-6 h-6 flex items-center justify-center bg-none border-none cursor-pointer transition-all duration-300 text-neutral hover:text-primary"
                        onClick={handlePrevMonth}
                        aria-label="Previous month"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M12 15L7 10L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    <button
                        className="w-6 h-6 flex items-center justify-center bg-none border-none cursor-pointer transition-all duration-300 text-neutral hover:text-primary"
                        onClick={handleNextMonth}
                        aria-label="Next month"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M8 15L13 10L8 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>

            <CalendarGrid
                year={year}
                month={month}
                selectedDate={selectedDate}
                events={events}
                onDateSelect={onDateSelect}
            />

            <MonthYearModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                currentYear={year}
                currentMonth={month}
                onYearChange={handleYearChange}
                onMonthSelect={handleMonthSelect}
            />
        </div>
    );
}
