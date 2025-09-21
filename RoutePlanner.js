import React, { useState } from 'react';
import { calculateRoutes } from '../../services/transitService';

const RoutePlanner = ({ onRoutesCalculated, setLoading }) => {
  const [startPoint, setStartPoint] = useState('');
  const [endPoint, setEndPoint] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!startPoint || !endPoint) return;
    
    setLoading(true);
    try {
      const routes = await calculateRoutes(startPoint, endPoint);
      onRoutesCalculated(routes);
    } catch (error) {
      console.error('Error calculating routes:', error);
    }
    setLoading(false);
  };

  return (
    <div className="route-planner">
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="start">From:</label>
          <input
            type="text"
            id="start"
            value={startPoint}
            onChange={(e) => setStartPoint(e.target.value)}
            placeholder="Enter starting location"
          />
        </div>
        <div className="input-group">
          <label htmlFor="end">To:</label>
          <input
            type="text"
            id="end"
            value={endPoint}
            onChange={(e) => setEndPoint(e.target.value)}
            placeholder="Enter destination"
          />
        </div>
        <button type="submit">Find Routes</button>
      </form>
    </div>
  );
};

export default RoutePlanner;