
import React from 'react';

const Fish: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
    <svg 
        viewBox="0 0 100 50" 
        className="absolute top-0 left-0 w-20 h-10 animate-swim" 
        style={style}
    >
        <path 
            d="M99.4,24.3c0,0-15.4-12.1-34.9-12.1c-13.4,0-23.3,4.2-29.1,8.3C29.6,24.7,19,29.3,0,24.3c0,0,13,10.1,34.2,10.1c11,0,20.4-2.8,26.4-6.4C69.3,23.3,86.2,24.3,99.4,24.3z" 
            fill={style.fill as string}
        />
    </svg>
);

const FishSwarm: React.FC = () => {
    const fishCount = 40;

    return (
        <div className="absolute inset-0 z-0">
            {Array.from({ length: fishCount }).map((_, i) => {
                const duration = Math.random() * 15 + 10; // 10-25 seconds
                const delay = Math.random() * -25; // Start at different times
                const top = Math.random() * 100;
                const scale = Math.random() * 0.5 + 0.4; // 0.4x to 0.9x size
                const color = Math.random() > 0.3 ? '#e45c4a' : '#f4c0b5';
                const opacity = Math.random() * 0.5 + 0.3; // 0.3 to 0.8 opacity

                const style: React.CSSProperties & { '--scale': number; '--translate-y': string; } = {
                    top: `${top}%`,
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                    '--scale': scale,
                    '--translate-y': `${Math.random() * 10 - 5}vh`,
                    fill: color,
                    opacity: opacity,
                };

                return <Fish key={i} style={style} />;
            })}
        </div>
    );
};

export default FishSwarm;
