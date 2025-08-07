import React from 'react';
import './Team.css';

const Team = ({ teamName, score, timeouts, onGoal, onTimeout, disabled }) => {

  // Create an array of timeout indicators to render
  const timeoutIndicators = [];
  for (let i = 0; i < 1; i++) { // Assuming 1 timeout per period max
    if (i < timeouts) {
      timeoutIndicators.push(<span key={i} className="timeout-indicator"></span>);
    } else {
      timeoutIndicators.push(<span key={i} className="timeout-indicator used"></span>);
    }
  }

  return (
    <div className="team">
      <div className="team-name">{teamName}</div>
      <div className="score">{String(score).padStart(2, '0')}</div>
      <div className="team-controls">
        <button onClick={onGoal} disabled={disabled}>+1 Gol</button>
        <button onClick={onTimeout} disabled={disabled || timeouts === 0}>
          Tiempo Muerto
        </button>
        <div className="timeouts">
          TM Restante: {timeoutIndicators}
        </div>
      </div>
    </div>
  );
};

export default Team;
