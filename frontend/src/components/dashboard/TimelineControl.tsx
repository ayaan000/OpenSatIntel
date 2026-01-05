'use client';

import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface TimelineControlProps {
    currentTime: Date;
    onTimeChange: (time: Date) => void;
}

export default function TimelineControl({ currentTime, onTimeChange }: TimelineControlProps) {
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePrevDay = () => {
        const newDate = new Date(currentTime);
        newDate.setDate(newDate.getDate() - 1);
        onTimeChange(newDate);
    };

    const handleNextDay = () => {
        const newDate = new Date(currentTime);
        newDate.setDate(newDate.getDate() + 1);
        onTimeChange(newDate);
    };

    const handleToday = () => {
        onTimeChange(new Date());
    };

    return (
        <div className="panel px-4 py-2 flex items-center gap-3">
            {/* Play/Pause button - for future animation */}
            <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors"
                title={isPlaying ? 'Pause' : 'Play timeline'}
            >
                {isPlaying ? (
                    <Pause className="w-4 h-4 text-primary" />
                ) : (
                    <Play className="w-4 h-4 text-dark-muted" />
                )}
            </button>

            <div className="h-6 w-px bg-dark-border" />

            {/* Date navigation */}
            <button
                onClick={handlePrevDay}
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors"
                title="Previous day"
            >
                <ChevronLeft className="w-4 h-4 text-dark-muted" />
            </button>

            <div className="flex items-center gap-2 min-w-[140px] justify-center">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-white">
                    {currentTime.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                    })}
                </span>
            </div>

            <button
                onClick={handleNextDay}
                className="p-2 hover:bg-dark-surface rounded-lg transition-colors"
                title="Next day"
            >
                <ChevronRight className="w-4 h-4 text-dark-muted" />
            </button>

            <div className="h-6 w-px bg-dark-border" />

            {/* Today button */}
            <button
                onClick={handleToday}
                className="px-3 py-1.5 text-xs font-medium text-dark-muted hover:text-white hover:bg-dark-surface rounded-lg transition-colors"
            >
                Today
            </button>
        </div>
    );
}
