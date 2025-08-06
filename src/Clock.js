import React, { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="box">
      <h2>🕒 Digital Clock</h2>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
}

export default Clock;
