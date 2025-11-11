
import React from 'react';

interface CountdownCalendarProps {
    title: string;
    targetDate: Date;
    currentDate: Date;
}

const CountdownCalendar: React.FC<CountdownCalendarProps> = ({ title, targetDate, currentDate }) => {
    const calculateDaysRemaining = (): number => {
        const today = new Date(currentDate);
        today.setHours(0, 0, 0, 0);

        const target = new Date(targetDate);
        target.setHours(0, 0, 0, 0);

        const diffTime = target.getTime() - today.getTime();
        if (diffTime < 0) return 0;

        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const daysRemaining = calculateDaysRemaining();

    return (
        <div className="w-40 h-44 sm:w-48 sm:h-52 bg-white rounded-2xl shadow-lg border-2 border-orange-200 flex flex-col p-1.5">
            <div className="bg-[#a6c1a2] rounded-t-lg text-white font-bold text-center py-1.5 text-xs sm:text-sm flex items-center justify-around px-2">
                <div className="w-1.5 h-4 bg-white/50 rounded-sm"></div>
                <div className="w-1.5 h-4 bg-white/50 rounded-sm"></div>
                <span>{title}</span>
                <div className="w-1.5 h-4 bg-white/50 rounded-sm"></div>
                <div className="w-1.5 h-4 bg-white/50 rounded-sm"></div>
            </div>
            <div className="flex-grow flex items-center justify-center bg-white rounded-b-lg border-t-4 border-orange-300">
                <span 
                    className="text-8xl sm:text-9xl font-bold text-[#85a782]" 
                    style={{ textShadow: '3px 3px 0 #fef9e7' }}
                >
                    {daysRemaining}
                </span>
            </div>
        </div>
    );
};

export default CountdownCalendar;
