import React, { useState } from "react";
import TopPanel from "./TopPanel";
import CardPanel from "./CardPanel";
import ListPanel from "./ListPanel";
import AddCardForm from "./AddCardForm";

const MainWindow = () => {
  const [showForm, setShowForm] = useState(false);
  const [cardData, setCardData] = useState(null);

  return (
    <div className="mainwindow">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        Home &gt; <span>Cards</span>
      </div>

      <div className="main-container">
        {/* Top Panel always visible */}
        <TopPanel onAdd={() => setShowForm(true)} />

        {/* Conditional Rendering */}
        {showForm ? (
          <AddCardForm
            onClose={() => setShowForm(false)}
            onSave={(data) => {
              setCardData(data);
              setShowForm(false);
            }}
          />
        ) : (
          <div className="content">
            <ListPanel />
            <CardPanel data={cardData} />
          </div>
        )}
      </div>
    </div>
  );
};

export default MainWindow;
