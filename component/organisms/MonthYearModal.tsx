'use client';

import { getAllMonths } from '../utils/calendar-utils';

interface MonthYearModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentYear: number;
    currentMonth: number;
    onYearChange: (year: number) => void;
    onMonthSelect: (month: number) => void;
}

export default function MonthYearModal({
    isOpen,
    onClose,
    currentYear,
    currentMonth,
    onYearChange,
    onMonthSelect
}: MonthYearModalProps) {
    if (!isOpen) return null;

    const months = getAllMonths();

    const handleMonthClick = (monthIndex: number) => {
        onMonthSelect(monthIndex);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-[1000] animate-[fadeIn_0.2s_ease]" onClick={onClose}>
            <div className="bg-white rounded-[24px] p-10 max-w-[600px] w-[90%] animate-[scaleUp_0.3s_cubic-bezier(0.16,1,0.3,1)] shadow-[0_20px_60px_rgba(0,0,0,0.2)] font-calendar" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-center gap-10 mb-10">
                    <button
                        className="w-12 h-12 flex items-center justify-center bg-[#F0F0F0] border-none rounded-full cursor-pointer transition-all duration-200 text-neutral hover:bg-[#E0E0E0]"
                        onClick={() => onYearChange(currentYear - 1)}
                        aria-label="Previous year"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    <h2 className="text-5xl font-black text-primary min-w-[140px] text-center tracking-[-0.02em]">{currentYear}</h2>

                    <button
                        className="w-12 h-12 flex items-center justify-center bg-[#F0F0F0] border-none rounded-full cursor-pointer transition-all duration-200 text-neutral hover:bg-[#E0E0E0]"
                        onClick={() => onYearChange(currentYear + 1)}
                        aria-label="Next year"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-10">
                    {months.map((month, index) => (
                        <button
                            key={month}
                            className={`p-4 py-2 bg-[#EBEBEB] border-none rounded-lg text-[13px] font-extrabold uppercase cursor-pointer transition-all duration-200 text-neutral hover:bg-[#D6D6D6] ${index === currentMonth ? 'bg-accent text-primary' : ''}`}
                            onClick={() => handleMonthClick(index)}
                        >
                            {month}
                        </button>
                    ))}
                </div>

                <button className="w-full p-4 bg-transparent border border-black rounded-full text-sm font-extrabold uppercase tracking-[0.05em] cursor-pointer transition-all duration-200 text-black hover:bg-black hover:text-white" onClick={onClose}>
                    CLOSE
                </button>
            </div>
        </div>
    );
}
