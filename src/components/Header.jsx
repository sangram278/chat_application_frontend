import React from "react";

export default function Header({ selectedContact, onLogout }) {
  return (
    <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
      <div>
        <strong>{selectedContact ? selectedContact.username : "No contact selected"}</strong>
      </div>
      <button className="btn btn-sm btn-danger" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
