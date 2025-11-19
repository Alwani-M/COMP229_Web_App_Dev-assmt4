// Page wrapper
export const pageStyle = {
  maxWidth: "900px",
  margin: "40px auto",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
};

// Forms
export const formContainer = {
  marginBottom: "30px",
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  background: "#f9f9f9",
};

export const inputStyle = {
  display: "block",
  width: "100%",
  padding: "8px",
  marginBottom: "12px",
  border: "1px solid #ccc",
  borderRadius: "4px",
};

export const textAreaStyle = {
  ...inputStyle,
  minHeight: "80px",
  resize: "vertical",
};

// Base button
export const buttonStyle = {
  padding: "8px 15px",
  marginRight: "10px",
  background: "#1976d2",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

// Variants
export const deleteButtonStyle = {
  ...buttonStyle,
  background: "red",
};

export const editButtonStyle = {
  ...buttonStyle,
  background: "orange",
};

export const saveButtonStyle = {
  ...buttonStyle,
  background: "green",
};

export const cancelButtonStyle = {
  ...buttonStyle,
  background: "gray",
};

// List item for CRUD lists
export const listItem = {
  marginBottom: "10px",
  padding: "10px",
  border: "1px solid #eee",
  borderRadius: "4px",
  background: "white",
};

// Aliases (so old names still work)
export const deleteBtn = deleteButtonStyle;
export const editButton = editButtonStyle;
export const saveButton = saveButtonStyle;
export const cancelButton = cancelButtonStyle;
