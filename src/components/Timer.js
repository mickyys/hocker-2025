import React from 'react';
import './Timer.css';

const Timer = ({ time, periodText }) => {
  // Format the time from seconds into MM:SS
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  return (
    <div className="timer-container">
      <div className="clock">{formatTime(time)}</div>
      <div className="period">{periodText}</div>
    </div>
  );
};

export default Timer;
