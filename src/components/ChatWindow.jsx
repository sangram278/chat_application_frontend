import { useState, useEffect, useRef } from "react";
import { getConversation } from "../api/UserAPI";

export default function ChatWindow({ currentUser, contact, stompClient }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Fetch conversation when contact changes
  useEffect(() => {
    if (!contact) return;

    const fetchMessages = async () => {
  try {
    const previousMessages = await getConversation(currentUser.userId, contact.userId);

    // Normalize messages: flatten sender and receiver to senderId and recipientId
    const normalizedMessages = (previousMessages || []).map(msg => ({
      messageId: msg.messageId,
      senderId: msg.sender.userId,
      receiverId: msg.receiver.userId,
      content: msg.content,
      timestamp: msg.timestamp,
      seen: msg.seen,
    }));

    setMessages(normalizedMessages);
  } catch (err) {
    console.error("Failed to fetch messages:", err);
  }
};


    fetchMessages();
  }, [contact, currentUser.userId]);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Subscribe to real-time messages for this contact
  useEffect(() => {
    if (!stompClient || !contact) return;

    const subscription = stompClient.subscribe(`/user/${currentUser.userId}/queue/messages`, (msg) => {
      const message = JSON.parse(msg.body);
      if (message.senderId === contact.userId || message.recipientId === contact.userId) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => subscription.unsubscribe();
  }, [stompClient, contact, currentUser.userId]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !stompClient || !contact) return;

    const message = {
      senderId: currentUser.userId,
      recipientId: contact.userId,
      content: newMessage.trim(),
      timestamp: new Date(),
    };

    // Send via WebSocket
    stompClient.publish({
      destination: `/app/chat.send/${contact.userId}`,
      body: JSON.stringify(message),
    });

    // Add locally
    setMessages((prev) => [...prev, message]);
    setNewMessage("");
  };

  return (
    <div className="d-flex flex-column h-100 p-3 border-start">
      <div className="flex-grow-1 overflow-auto mb-3">
        {messages.map((msg) => {
  const isSender = msg.senderId === currentUser.userId;
  const key = `${msg.senderId}-${msg.receiverId}-${msg.timestamp}`;
  return (
    <div
      key={key}
      className={`d-flex mb-2 ${isSender ? "justify-content-end" : "justify-content-start"}`}
    >
      <div
        className={`p-2 rounded ${isSender ? "bg-primary text-white" : "bg-light"}`}
        style={{ maxWidth: "70%" }}
      >
        <div>{msg.content}</div>
        {msg.timestamp && (
          <div style={{ fontSize: "0.7em", color: "#666", textAlign: "right" }}>
            {new Date(msg.timestamp).toLocaleTimeString()}
          </div>
        )}
      </div>
    </div>
  );
})}
        <div ref={messagesEndRef}></div>
      </div>

      <form onSubmit={handleSendMessage} className="d-flex">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Send
        </button>
      </form>
    </div>
  );
}
