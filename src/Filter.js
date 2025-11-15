import React from 'react';

const Filter = ({ filterTitle, setFilterTitle, filterRate, setFilterRate }) => {
  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Rechercher par titre"
        value={filterTitle}
        onChange={(e) => setFilterTitle(e.target.value)}
        style={{ marginRight: 10, padding: 5 }}
      />
      <input
        type="number"
        min="0"
        max="10"
        placeholder="Note minimale"
        value={filterRate}
        onChange={(e) => setFilterRate(Number(e.target.value))}
        style={{ padding: 5 }}
      />
    </div>
  );
};

export default Filter;
