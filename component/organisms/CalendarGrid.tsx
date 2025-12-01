'use client';

import CalendarDay from '../atoms/CalendarDay';
import { Event } from '../types/types';
import { getCalendarDays, isSameDay, isToday, hasEvents } from '../utils/calendar-utils';

interface CalendarGridProps {
    year: number;
    month: number;
    selectedDate: Date;
    events: Event[];
    onDateSelect: (date: Date) => void;
}

export default function CalendarGrid({
    year,
    month,
    selectedDate,
    events,
    onDateSelect
}: CalendarGridProps) {
    const days = getCalendarDays(year, month);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div>
            <div className="grid grid-cols-7 gap-0 mb-4">
                {weekDays.map((day) => (
                    <div key={day} className="text-center text-sm font-bold p-2 text-primary">
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-y-4 gap-x-0">
                {days.map((date, index) => {
                    const isCurrentMonth = date.getMonth() === month;
                    const isTodayDate = isToday(date);
                    const isSelected = isSameDay(date, selectedDate);
                    const hasEvent = hasEvents(events, date);

                    return (
                        <CalendarDay
                            key={index}
                            date={date}
                            isCurrentMonth={isCurrentMonth}
                            isToday={isTodayDate}
                            isSelected={isSelected}
                            hasEvent={hasEvent}
                            onClick={() => onDateSelect(date)}
                        />
                    );
                })}
            </div>
        </div>
    );
}
