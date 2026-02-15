import React from "react";


function formatPhone(value) {
  const digits = value.replace(/\D/g, "");

  let cleaned = digits;
  if (cleaned.startsWith("8")) cleaned = "7" + cleaned.slice(1);
  if (!cleaned.startsWith("7")) cleaned = "7" + cleaned;

  const parts = cleaned.slice(0, 11);

  let result = "+7";

  if (parts.length > 1) {
    result += " (" + parts.slice(1, 4);
  }
  if (parts.length >= 4) {
    result += ")";
  }
  if (parts.length > 4) {
    result += " " + parts.slice(4, 7);
  }
  if (parts.length > 7) {
    result += "-" + parts.slice(7, 9);
  }
  if (parts.length > 9) {
    result += "-" + parts.slice(9, 11);
  }

  return result;
}

function PhoneInput({ value, onChange }) {
  const handleChange = (e) => {
    const formatted = formatPhone(e.target.value);
    onChange(formatted);
  };

  return (
    <>
      <input
        type="tel"
        value={value}
        onChange={handleChange}
        placeholder="Телефон"
      />
    </>
  );
}

export default PhoneInput;