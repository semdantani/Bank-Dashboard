import React, { useState } from "react";

const CardPanel = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  return (
    <div className="card-panel">
      {/* LEFT SIDE */}
      <div className="card-wrapper">
        <div className="active">{data?.cardType || "Credit Card"}</div>
        <div
          className="show-card"
          onClick={toggleVisibility}
          style={{ cursor: "pointer" }}
        >
          {isVisible ? "Hide card Number" : "👁 Show Card Number"}
        </div>

        {/* Card */}
        <div className="card-ui">
          <div className="bank">{data?.bank || "HDFC BANK"}</div>

          <div className="name">{data?.name || "John Watson"}</div>

          <div className="number">
            {isVisible
              ? data?.number || "1234 4567 6789 1011"
              : "**** **** **** 1011"}
          </div>

          <div className="bottom">
            <div>
              <p className="label">VALID TILL</p>
              <p>{data?.expiry || "12/26"}</p>
            </div>

            <div>
              <p className="label lb1">
                CVV : {isVisible ? data?.cvv || "123" : "***"}
              </p>
              <p></p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE ACTIONS */}
      <div className="actions-container">
        <div className="action-item">
          <button className="circle-btn">🔒</button>
          <span>Lock Card</span>
        </div>
        <div className="action-item">
          <button className="circle-btn">📥</button>
          <span>Archive</span>
        </div>
        <div className="action-item">
          <button className="circle-btn">✅</button>
          <span>Set As Default</span>
        </div>
        <div className="action-item">
          <button className="circle-btn gpay">G</button>
          <span>Add to GPay</span>
        </div>
      </div>
    </div>
  );
};

export default CardPanel;
