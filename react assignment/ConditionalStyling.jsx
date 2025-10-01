import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const StatusCard = ({ status }) => {
  let colorClass = 'bg-secondary'; 

  if (status === 'success') colorClass = 'bg-success';
  if (status === 'error') colorClass = 'bg-danger';
  if (status === 'warning') colorClass = 'bg-warning text-dark';

  return (
    <div className={`${colorClass} text-white p-4 rounded text-center`}>
      {status.toUpperCase()}
    </div>
  );
};

export default function App() {
  const [status, setStatus] = useState('success');

  return (
    <div className="p-4 min-vh-100 bg-light">
      <div className="container">
        <StatusCard status={status} />

        <div className="d-flex gap-2 mt-3">
          <button onClick={() => setStatus('success')} className="btn btn-success flex-fill">
            Success
          </button>
          <button onClick={() => setStatus('error')} className="btn btn-danger flex-fill">
            Error
          </button>
          <button onClick={() => setStatus('warning')} className="btn btn-warning flex-fill">
            Warning
          </button>
        </div>
      </div>
    </div>
  );
}
