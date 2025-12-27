import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import Header from "../components/Header";
import { getRegisteredContacts } from "../api/UserAPI";
import { Client } from "@stomp/stompjs";

export default function ChatPage({ currentUser, onLogout }) {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [stompClient, setStompClient] = useState(null); // ✅ store client in state

  const dummyContacts = ["1234567890", "9876543210", "9999888877", "9777617436"];

  // Fetch contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const registeredContacts = await getRegisteredContacts(currentUser.userId, dummyContacts);
        setContacts(registeredContacts);
      } catch (err) {
        console.error("Failed to fetch contacts", err);
      }
    };
    fetchContacts();
  }, [currentUser]);

  // Initialize WebSocket client
  useEffect(() => {
    if (!currentUser) return;

    const client = new Client({
      brokerURL: "ws://localhost:8080/ws-chat",
      reconnectDelay: 5000,
    });

    client.onConnect = () => {
      console.log("Connected to WebSocket");
      setStompClient(client); // ✅ store in state once connected

      client.subscribe("/topic/status", (msg) => {
        const updatedUser = JSON.parse(msg.body);
        setContacts((prev) =>
          prev.map((c) =>
            c.userId === updatedUser.userId
              ? { ...c, onlineStatus: updatedUser.onlineStatus }
              : c
          )
        );
      });
    };

    client.activate();

    return () => client.deactivate();
  }, [currentUser]);

  return (
    <div className="d-flex vh-100">
      <Sidebar
        contacts={contacts}
        currentUser={currentUser}
        selectedContact={selectedContact}
        setSelectedContact={setSelectedContact}
      />

      <div className="flex-grow-1 d-flex flex-column">
        <Header selectedContact={selectedContact} onLogout={onLogout} />

        {selectedContact ? (
          stompClient ? (
            <ChatWindow
              currentUser={currentUser}
              contact={selectedContact}
              stompClient={stompClient} // ✅ safe, from state
            />
          ) : (
            <div className="d-flex justify-content-center align-items-center flex-grow-1 text-muted">
              Connecting...
            </div>
          )
        ) : (
          <div className="d-flex justify-content-center align-items-center flex-grow-1 text-muted">
            Select a contact to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
