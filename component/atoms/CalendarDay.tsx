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

    const getStyle = () => {
        if (isSelected) {
            return { backgroundColor: 'var(--color-primary)', color: 'var(--color-base)' };
        }
        if (hasEvent) {
            return { backgroundColor: 'var(--color-accent)' };
        }
        return {};
    };

    return (
        <button
            onClick={onClick}
            style={getStyle()}
            className={`
                aspect-square flex items-center justify-center text-sm font-medium border-none bg-transparent text-neutral relative w-10 h-10 mx-auto rounded-full cursor-pointer transition-all duration-200
                ${!isCurrentMonth ? 'text-[#ccc]' : ''}
                ${isToday ? 'font-bold' : ''}
                ${hasEvent && !isSelected ? 'text-primary font-extrabold hover:bg-soft-gray! hover:text-neutral!' : ''}
                ${!hasEvent && !isSelected ? 'hover:bg-soft-gray' : ''}
                ${isSelected ? 'font-bold' : ''}
            `}
        >
            {day}
        </button>
    );
}
