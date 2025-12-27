import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { useEffect, useRef } from "react";

export function useWebSocket(currentUser, setContacts, onMessageReceived) {
  const stompClientRef = useRef(null);

  useEffect(() => {
    if (!currentUser) return;

    const socket = new SockJS("http://localhost:8080/ws-chat");
    const stompClient = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
    });

    stompClient.onConnect = () => {
      console.log("Connected to WebSocket");

      // ✅ Subscribe to online/offline status
      stompClient.subscribe("/topic/status", (message) => {
        const updatedUser = JSON.parse(message.body);
        setContacts((prev) =>
          prev.map((c) =>
            c.userId === updatedUser.userId
              ? { ...c, onlineStatus: updatedUser.onlineStatus }
              : c
          )
        );
      });

      // ✅ Subscribe to direct messages
      stompClient.subscribe(`/user/${currentUser.userId}/queue/messages`, (msg) => {
        const message = JSON.parse(msg.body);
        onMessageReceived && onMessageReceived(message);
      });
    };

    stompClient.activate();
    stompClientRef.current = stompClient;

    return () => {
      stompClient.deactivate();
    };
  }, [currentUser, setContacts, onMessageReceived]);

  // Send message helper
  const sendMessage = (receiverId, message) => {
    if (!stompClientRef.current || !stompClientRef.current.active) return;
    stompClientRef.current.publish({
      destination: `/app/chat.send/${receiverId}`,
      body: JSON.stringify(message),
    });
  };

  return { sendMessage };
}
