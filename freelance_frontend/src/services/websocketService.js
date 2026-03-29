import { Client } from "@stomp/stompjs";

let stompClient = null;
let messageCallback = null;
let connectionCallback = null;
let isActivating = false;

const connect = (onMessageReceived, onConnectionChange) => {
  messageCallback = onMessageReceived;
  connectionCallback = onConnectionChange;

  if (stompClient && stompClient.connected) {
    console.log("✅ Already connected, callback updated");
    connectionCallback?.(true);
    return;
  }

  if (isActivating) {
    console.log("⏳ Already activating, skipping");
    return;
  }

  if (stompClient) {
    try { stompClient.deactivate(); } catch (e) {}
    stompClient = null;
  }

  const token = localStorage.getItem("token");
  if (!token) {
    console.error("❌ No token — cannot connect WebSocket");
    connectionCallback?.(false);
    return;
  }

  isActivating = true;

  stompClient = new Client({
    // Plain WebSocket — no SockJS
    brokerURL: `ws://localhost:8080/ws-chat/websocket?token=${token}`,
    reconnectDelay: 0,
    debug: (str) => console.log("STOMP:", str),
    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },

    onConnect: () => {
      isActivating = false;
      console.log("✅ WebSocket CONNECTED");
      connectionCallback?.(true);

      stompClient.subscribe("/user/queue/messages", (msg) => {
        const message = JSON.parse(msg.body);
        console.log("📩 Received message:", message);
        if (messageCallback) messageCallback(message);
      });
    },

    onStompError: (frame) => {
      isActivating = false;
      console.error("❌ STOMP ERROR:", frame.headers["message"], frame.body);
      connectionCallback?.(false);
    },

    onDisconnect: () => {
      isActivating = false;
      console.log("🔌 WebSocket disconnected");
      connectionCallback?.(false);
    },

    onWebSocketError: (error) => {
      isActivating = false;
      console.error("❌ WebSocket error:", error);
      connectionCallback?.(false);
    },
  });

  stompClient.activate();
};

const sendMessage = (message) => {
  if (!stompClient || !stompClient.connected) {
    console.error("❌ WebSocket NOT CONNECTED — cannot send");
    return false;
  }
  console.log("📤 Sending:", message);
  stompClient.publish({
    destination: "/app/sendMessage",
    body: JSON.stringify(message),
  });
  return true;
};

const disconnect = () => {
  messageCallback = null;
  connectionCallback = null;
  isActivating = false;
  if (stompClient) {
    try { stompClient.deactivate(); } catch (e) {}
    stompClient = null;
  }
};

const isConnected = () => !!(stompClient && stompClient.connected);

export default { connect, sendMessage, disconnect, isConnected };