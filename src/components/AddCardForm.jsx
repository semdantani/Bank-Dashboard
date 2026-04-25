import React, { useState } from "react";

const AddCardForm = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
    cardType: "",
    bank: "",
    name: "",
    number: "",
    date: "",
    cvv: "",
  });

  // Handle Card Number: Only digits, Max 16
  const handleNumberChange = (e) => {
    const val = e.target.value.replace(/\D/g, ""); // Remove non-digits
    if (val.length <= 16) {
      setForm({ ...form, number: val });
    }
  };

  // Handle Date: Only digits, MM/YY format, Max 5 characters
  const handleDateChange = (e) => {
    let val = e.target.value.replace(/\D/g, ""); // Remove non-digits
    if (val.length > 2) {
      val = val.substring(0, 2) + "/" + val.substring(2, 4);
    }
    if (val.length <= 5) {
      setForm({ ...form, date: val });
    }
  };

  // Handle CVV: Only digits, Max 3
  const handleCVVChange = (e) => {
    const val = e.target.value.replace(/\D/g, ""); // Remove non-digits
    if (val.length <= 3) {
      setForm({ ...form, cvv: val });
    }
  };

  const handleSave = () => {
    // Simple validation before calling onSave
    if (form.number.length !== 16)
      return alert("Card Number must be 16 digits");
    if (form.date.length !== 5) return alert("Date must be in MM/YY format");
    if (form.cvv.length !== 3) return alert("CVV must be 3 digits");

    onSave(form);
  };
  const handleCardType = (e) => {
    setForm({ ...form, cardType: e.target.value });
  };
  return (
    <div className="form">
      <div className="form-box">
        <h3>Add Card Details</h3>

        <select
          value={form.cardType}
          onChange={(e) => setForm({ ...form, cardType: e.target.value })}
          style={{
            width: "100%",
            padding: "10px",
            margin: "10px 0",
            border: "1px solid #ddd",
            borderRadius: "4px",
            fontSize: "14px",
          }}
        >
          <option value="Credit Card">💳 Credit Card</option>
          <option value="Debit Card">💳 Debit Card</option>
        </select>

        <input
          type="text"
          placeholder="Bank Name"
          onChange={(e) => setForm({ ...form, bank: e.target.value })}
          maxLength="10"
        />
        <input
          type="text"
          placeholder="Holder Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          maxLength="15"
        />
        <input
          type="text"
          placeholder="Card Number"
          onChange={(e) => setForm({ ...form, number: e.target.value })}
        />
        <input
          type="text"
          placeholder="Valid Date"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <input
          type="text"
          placeholder="CVV NO"
          onChange={(e) => setForm({ ...form, cvv: e.target.value })}
        />
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default AddCardForm;
