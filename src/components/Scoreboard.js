import React, { useState, useEffect, useRef } from 'react';
import Team from './Team';
import Timer from './Timer';
import Controls from './Controls';
import './Scoreboard.css';

// Constants for game times
const PERIOD_TIME = 25 * 60; // 25 minutes in seconds
const HALFTIME_TIME = 10 * 60; // 10 minutes
const TIMEOUT_TIME = 1 * 60; // 1 minute

const Scoreboard = () => {
  const [scores, setScores] = useState({ home: 0, away: 0 });
  const [time, setTime] = useState(PERIOD_TIME);
  const [isActive, setIsActive] = useState(false);
  const [period, setPeriod] = useState(1); // 1, 'halftime', 2, 'finished'
  const [timeouts, setTimeouts] = useState({ home: 1, away: 1 });

  // A more robust state to handle different game phases like a timeout
  const [gamePhase, setGamePhase] = useState('playing'); // playing, timeout, halftime, finished
  const timeBeforeTimeout = useRef(0);

  const buzzerRef = useRef(null);

  // Main game timer
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setTime(prevTime => {
          if (prevTime > 0) {
            return prevTime - 1;
          }

          // --- TIME'S UP LOGIC ---
          buzzerRef.current.play();
          setIsActive(false);

          if (gamePhase === 'playing') {
            if (period === 1) {
              setGamePhase('halftime');
              setTime(HALFTIME_TIME);
              // Reset timeouts for the second half
              setTimeouts({ home: 1, away: 1 });
            } else if (period === 2) {
              setGamePhase('finished');
              setPeriod('finished');
            }
          } else if (gamePhase === 'halftime') {
            setGamePhase('playing');
            setPeriod(2);
            setTime(PERIOD_TIME);
          } else if (gamePhase === 'timeout') {
            // Timeout ended, return to game
            setGamePhase('playing');
            setTime(timeBeforeTimeout.current);
            setIsActive(true); // Resume game immediately
          }
          return 0;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, gamePhase, period]);

  const handleStartStop = () => {
    if (gamePhase === 'finished') return;
    // If it's halftime, pressing start moves to the next period
    if (gamePhase === 'halftime' && !isActive) {
        setIsActive(true); // Start the halftime countdown
        return;
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setScores({ home: 0, away: 0 });
    setTime(PERIOD_TIME);
    setPeriod(1);
    setTimeouts({ home: 1, away: 1 });
    setGamePhase('playing');
  };

  const handleGoal = (team) => {
    if (gamePhase !== 'playing') return;
    setScores(prevScores => ({
      ...prevScores,
      [team]: prevScores[team] + 1
    }));
  };

  const handleTimeout = (team) => {
    if (timeouts[team] > 0 && isActive && gamePhase === 'playing') {
        setTimeouts(prev => ({...prev, [team]: prev[team] - 1}));
        timeBeforeTimeout.current = time; // Save current time
        setGamePhase('timeout');
        setTime(TIMEOUT_TIME); // Start 1-minute timeout
    }
  };

  const getPeriodText = () => {
      if (gamePhase === 'timeout') return "TIEMPO MUERTO";
      if (gamePhase === 'halftime') return "ENTRETIEMPO";
      if (gamePhase === 'finished') return "FINALIZADO";
      if (period === 1) return "1er Tiempo";
      if (period === 2) return "2do Tiempo";
      return "";
  }

  return (
    <div className="scoreboard">
      <audio ref={buzzerRef} src="buzzer.mp3" />
      <div className="home-team-grid">
        <Team
            teamName="LOCAL"
            score={scores.home}
            timeouts={timeouts.home}
            onGoal={() => handleGoal('home')}
            onTimeout={() => handleTimeout('home')}
            disabled={gamePhase !== 'playing'}
        />
      </div>
      <div className="timer-grid">
        <Timer time={time} periodText={getPeriodText()} />
      </div>
      <div className="away-team-grid">
        <Team
            teamName="VISITANTE"
            score={scores.away}
            timeouts={timeouts.away}
            onGoal={() => handleGoal('away')}
            onTimeout={() => handleTimeout('away')}
            disabled={gamePhase !== 'playing'}
        />
      </div>
      <div className="controls-grid">
        <Controls
            onStartStop={handleStartStop}
            onReset={handleReset}
            isActive={isActive}
            isHalftime={gamePhase === 'halftime'}
        />
      </div>
    </div>
  );
};

export default Scoreboard;
