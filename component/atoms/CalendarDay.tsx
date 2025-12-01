interface CalendarDayProps {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
    hasEvent: boolean;
    onClick: () => void;
}

export default function CalendarDay({
    date,
    isCurrentMonth,
    isToday,
    isSelected,
    hasEvent,
    onClick
}: CalendarDayProps) {
    const day = date.getDate();

    return (
        <button
            onClick={onClick}
            className={`
                aspect-square flex items-center justify-center text-sm font-medium border-none bg-transparent text-neutral relative w-10 h-10 mx-auto rounded-full cursor-pointer transition-all duration-200
                ${!isCurrentMonth ? 'text-[#ccc]' : ''}
                ${isToday ? 'font-bold' : ''}
                ${hasEvent && !isSelected ? 'bg-accent text-primary font-extrabold hover:bg-[#ffb3c0]' : ''}
                ${!hasEvent && !isSelected ? 'hover:bg-soft-gray' : ''}
                ${isSelected ? 'bg-primary font-bold text-white hover:bg-[#d90628]' : ''}
            `}
        >
            {day}
        </button>
    );
}
