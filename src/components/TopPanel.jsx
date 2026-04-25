import React from "react";

const TopPanel = ({ onAdd }) => {
  return (
    <div className="Top">
      <div className="tabs">
        <p className="active">Saved Card</p>
        <p>CD Card</p>
      </div>

      <button className="addbutn" onClick={onAdd}>
        + Add Card
      </button>
    </div>
  );
};

export default TopPanel;
