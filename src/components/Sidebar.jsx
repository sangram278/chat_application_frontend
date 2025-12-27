import React from "react";

export default function Sidebar({
  contacts,
  currentUser,
  selectedContact,
  setSelectedContact,
}) {
  return (
    <div className="bg-light border-end" style={{ width: "250px" }}>
      <div className="pt-2 border-bottom">
        <h5>👋,{currentUser.username}</h5>
        {/* <p className="text-muted mb-0">Logged in as: {currentUser.username}</p> */}
      </div>

      <div className="list-group list-group-flush">
        {contacts.length === 0 && (
          <div className="p-2 text-muted">No contacts found</div>
        )}

        {contacts.map((contact) => (
          <button
            key={contact.userId}
            type="button"
            className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${
              selectedContact?.userId === contact.userId ? "active" : ""
            }`}
            onClick={() => setSelectedContact(contact)}
          >
            <span>{contact.username}</span>
            <span
              className={`badge rounded-pill ${
                contact.onlineStatus ? "bg-success" : "bg-secondary"
              }`}
            >
              {contact.onlineStatus ? "Online" : "Offline"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
