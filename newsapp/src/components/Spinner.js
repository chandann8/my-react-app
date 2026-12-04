import React from 'react';

export default function Spinner() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '50vh' }}
    >
      <img
        src={`${process.env.PUBLIC_URL}/loading.gif`}
        alt="Loading..."
        style={{ width: '60px', height: '60px' }}
      />
    </div>
  );
}