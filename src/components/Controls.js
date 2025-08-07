import React from 'react';
import './Controls.css';

const Controls = ({ onStartStop, onReset, isActive, isHalftime }) => {

  const getButtonText = () => {
    if (isHalftime && !isActive) return "INICIAR ENTRETIEMPO";
    if (isHalftime && isActive) return "INICIAR 2DO TIEMPO";
    return isActive ? "DETENER" : "INICIAR";
  }

  const getButtonClass = () => {
    return isActive ? 'stop-button' : 'start-button';
  }

  return (
    <div className="controls-container">
      <button
        className={`control-button ${getButtonClass()}`}
        onClick={onStartStop}
      >
        {getButtonText()}
      </button>
      <button className="control-button reset-button" onClick={onReset}>
        REINICIAR PARTIDO
      </button>
    </div>
  );
};

export default Controls;
