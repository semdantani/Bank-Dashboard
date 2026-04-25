import React, { useState } from "react";

const ListPanel = () => {
  const [open, setOpen] = useState(true);
  return (
    <div className="list-panel">
      {/* Card Details (Closed) */}
      <div className="section">
        <div className="section-header">
          <span>Card Details</span>
          <span>▼</span>
        </div>
      </div>

      {/* Transactions (Open) */}
      <div className="section">
        <div className="section-header">
          <span>Today's Transactions</span>
          <span>▲</span>
        </div>

        <div className="transaction">
          <div className="row1">
            <p className="title">Ordered Food</p>
            <p className="amount">- $20</p>
          </div>
          <p className="date">12 Sep 2023</p>
          <p className="status">Applied to credit card</p>
        </div>

        <div className="transaction">
          <div className="row1">
            <p className="title">Refund</p>
            <p className="amount green">+ $10</p>
          </div>
          <p className="date">11 Sep 2023</p>
          <p className="status">Applied to credit card</p>
        </div>

        <div className="transaction">
          <div className="row1">
            <p className="title">Electric Bill</p>
            <p className="amount">- $50</p>
          </div>
          <p className="date">10 Sep 2023</p>
          <p className="status">Applied to credit card</p>
        </div>
      </div>
    </div>
  );
};

export default ListPanel;
