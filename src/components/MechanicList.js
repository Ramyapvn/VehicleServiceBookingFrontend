import React, { useEffect, useState } from 'react';
import { getAllMechanics } from '../services/serviceCenterService';

function MechanicList() {
  const [mechanics, setMechanics] = useState([]);

  useEffect(() => {
    getAllMechanics()
      .then(res => setMechanics(res.data))
      .catch(() => alert('Failed to fetch mechanics'));
  }, []);

  return (
    <div>
      <h3>Mechanics</h3>
      <ul>
        {mechanics.map(mechanic => (
          <li key={mechanic.mechanicId}>
            {mechanic.name} - {mechanic.expertise}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default MechanicList;