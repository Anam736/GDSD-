import React, { useState, useEffect, useRef } from "react";
import styles from "./Chatbox.module.css";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { useNavigate } from "react-router-dom";

const SOCKET_URL = "/wss";

const Chatbox = ({ loggedInUsername }) => {

    const [newMessage, setNewMessage] = useState("");
    const [username, setUsername] = useState(loggedInUsername);
    const [error, setError] = useState("");
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [privateMessages, setPrivateMessages] = useState({});
    const [translateEnabled, setTranslateEnabled] = useState(false);
    const navigate = useNavigate();

    const messagesEndRef = useRef(null);
    const stompClientRef = useRef(null);

    // Helper function to send a message
    const handleSendMessage = (receiver = null) => {
        if (newMessage.trim() && receiver) {
            const date = new Date();
            const message = {
                content: newMessage,
                sender: username,
                receiver: receiver,
                timestamp: date,
                type: "CHAT"
            };
            console.log("Sending message:", message);
            sendMessage(message);
            setNewMessage("");
            addPrivateMessage(receiver, message);
            setTimeout(scrollToBottom, 100);
        }
    };

    const translateMessage = async (originalText) => {
        try {
            const response = await fetch("/translate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    q: originalText,
                    source: "en",
                    target: "de",
                    format: "text"
                })
            });
            const data = await response.json();
            return data.translatedText;
        } catch (error) {
            console.error("Error:", error);
            return originalText;
        }
    };

    const translateSingleMessage = async (msgId, content) => {
        console.log('Translating message:', { msgId, content });

        try {
            const response = await fetch('/translate', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    q: content,
                    source: "auto",
                    target: "de",
                    format: "text"
                })
            });

            if (!response.ok) {
                throw new Error('Translation request failed');
            }

            const data = await response.json();
            console.log('Translation response:', data);

            const translatedText = data.translatedText || data;

            setPrivateMessages(prev => {
                const updatedMessages = {
                    ...prev,
                    [selectedUser]: prev[selectedUser].map(msg => {
                        if (msg.id === msgId) {
                            return {
                                ...msg,
                                translatedContent: translatedText,
                                isTranslated: true
                            };
                        }
                        return msg;
                    })
                };
                return updatedMessages;
            });
        } catch (error) {
            console.error('Translation failed:', error);
        }
    };

    // Helper function to handle Enter key press
    const handleKeyDown = (e, receiver = null) => {
        if (e.key === "Enter") {
            handleSendMessage(receiver);
        }
    };


    // Helper function to select recipient
    const handleRecipientSelect = (recipientUsername) => {
        console.log(`Selected recipient: ${recipientUsername}`);
        setSelectedUser(recipientUsername);
        if (!privateMessages[recipientUsername]) {
            fetchPrivateChatHistory(recipientUsername);
        }
        setTimeout(scrollToBottom, 100);
    };

    // Initialize WebSocket connection
    const initializeWebSocket = (user) => {
        const socket = new SockJS(SOCKET_URL);
        const client = new Client({
            webSocketFactory: () => socket,
            reconnectDelay: 5000,
            onConnect: () => {
                console.log("WebSocket connected");
                setError("");
                addUser(user, client);
                subscribePrivateMessages(client, user);
            },
            onStompError: (frame) => {
                console.error("STOMP error:", frame.headers["message"]);
                setError("Connection error: " + frame.headers["message"]);
            },
            onWebSocketClose: () => {
                console.warn("WebSocket connection closed");
                setError("Connection to the server lost.");
            }
        });

        client.activate();
        stompClientRef.current = client;
    };

    // Disconnect WebSocket connection
    const disconnectWebSocket = () => {
        if (stompClientRef.current) {
            stompClientRef.current.deactivate();
            stompClientRef.current = null;
        }
    };

    // Add user to chat
    const addUser = (user, client) => {
        const chatMessage = { sender: user, type: "JOIN" };
        console.log(`Adding user: ${user}`);
        client.publish({
            destination: "/app/chat.addUser",
            body: JSON.stringify(chatMessage)
        });
    };

    // Fetch private chat history
    const fetchPrivateChatHistory = async (user) => {
        try {
            console.log(`Fetching private chat history for ${user}`);
            const response = await fetch(
                `/api/chat/history/private?user1=${encodeURIComponent(username)}&user2=${encodeURIComponent(user)}`
            );
            console.log("Response status:", response.status);
            if (!response.ok) {
                throw new Error("Error loading private chat history");
            }
            const data = await response.json();
            console.log("Private messages for ${user}:", data);

            let updatedData = data;
            if (translateEnabled) {
                updatedData = await Promise.all(
                    data.map(async (msg) => {
                        // Optional: Originaltext merken
                        msg.originalContent = msg.content;
                        const translatedText = await translateMessage(msg.content);
                        msg.translatedContent = translatedText;
                        return msg;
                    })
                );
            } else {
                data.forEach((msg) => {
                    msg.originalContent = msg.content;
                });
            }

            setPrivateMessages((prev) => {
                const updatedMessages = Object.assign({}, prev);
                updatedMessages[user] = updatedData;
                updatedMessages[user] = data;
                return updatedMessages;
            });
            setTimeout(scrollToBottom, 100);
        } catch (err) {
            console.error(err);
            setError("Error loading private chat history");
        }
    };

    // Fetch users list
    const fetchUsers = async () => {
        try {
            console.log("Fetching users list");
            const response = await fetch("/api/users/all");
            console.log("Response status:", response.status);
            if (!response.ok) {
                throw new Error("Error loading users");
            }
            const data = await response.json();
            console.log("Raw user data:", data);
            const filteredUsers = data.filter((user) => user.username !== username);
            setUsers(filteredUsers);
            console.log("Users fetched:", filteredUsers);
        } catch (err) {
            console.error(err);
            setError("Error loading users list");
        }
    };

    // Subscribe to private messages
    const subscribePrivateMessages = (client, user) => {
        client.subscribe(`/topic/messages/${user}`, (msg) => {
            const receivedMessage = JSON.parse(msg.body);
            const sender = receivedMessage.sender;
            console.log(`Received private message from ${sender}:`, receivedMessage);

            receivedMessage.originalContent = receivedMessage.content;

            addPrivateMessage(sender, receivedMessage);

            if (translateEnabled) {
                translateMessage(receivedMessage.content)
                    .then((translatedText) => {

                        setPrivateMessages((prev) => {
                            const userMessages = prev[sender] || [];
                            if (userMessages.length === 0) {
                                return prev;
                            }

                            const idx = userMessages.lastIndexOf(receivedMessage);

                            if (idx !== -1) {
                                userMessages[idx].translatedContent = translatedText;
                            }

                            return {
                                ...prev,
                                [sender]: [...userMessages]
                            };
                        });
                    })
                    .catch((err) => {
                        console.error("Error:", err);
                    });
            }
        });
    };

    // Send message via WebSocket
    const sendMessage = (message) => {
        if (stompClientRef.current) {
            console.log("Sending message via WebSocket:", message);
            stompClientRef.current.publish({
                destination: "/app/chat.sendMessage",
                body: JSON.stringify(message)
            });
        }
    };

    // Helper function to add a private message
    const addPrivateMessage = (sender, message) => {
        setPrivateMessages((prev) => {
            const userMessages = prev[sender] ? prev[sender].concat(message) : [message];
            const updatedMessages = Object.assign({}, prev);
            updatedMessages[sender] = userMessages;
            return updatedMessages;
        });
    };

    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        if ((newMessage === "" && privateMessages[selectedUser]?.length > 0) || selectedUser) {
            scrollToBottom();
        }
    }, [newMessage, selectedUser]);

    // Effect to log selected user
    useEffect(() => {
        console.log(`Selected User: ${selectedUser}`);
    }, [selectedUser]);

    const chatBackgroundStyle = {
        backgroundImage: "url('/images/chat_2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

    };

    useEffect(() => {
        const translateAllCurrentMessages = async () => {
            if (!selectedUser) return;
            const messages = privateMessages[selectedUser] || [];
            if (translateEnabled) {
                for (let msg of messages) {
                    if (!msg.translatedContent) {
                        if (!msg.originalContent) {
                            msg.originalContent = msg.content;
                        }
                        msg.translatedContent = await translateMessage(msg.content);
                    }
                }
                setPrivateMessages((prev) => ({
                    ...prev,
                    [selectedUser]: [...messages]
                }));
            }
        };
        if (translateEnabled) {
            translateAllCurrentMessages();
        }
    }, [translateEnabled, selectedUser, privateMessages]);

    useEffect(() => {
        fetchUsers();
        initializeWebSocket(username);
        return () => {
            disconnectWebSocket();
        };
    }, []);

    function goToUserProfile() {
        //go through users and find the user with the selectedUser (username)
        let user = users.find(user => user.username === selectedUser);
        let usertype = user.userType;
        if (usertype === "landlord") {
            navigate("/landlordProfile", { state: { username: selectedUser } });
        }
        if (usertype === "student") {
            navigate("/studentProfile", { state: { username: selectedUser } });
        }
    }

    const startVideoCall = (targetUsername) => {
        try {

            const webrtcUrl = `/webrtc?clientId=${encodeURIComponent(username)}&targetId=${encodeURIComponent(targetUsername)}`;

            const width = 900;
            const height = 650;
            const left = (window.innerWidth - width) / 2;
            const top = (window.innerHeight - height) / 2;

            window.open(
                webrtcUrl, 
                "VideoCall", 
                `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=no,status=no,location=no`
            );
            
            // Log the action
            console.log(`Starting video call with ${targetUsername}`);
        } catch (error) {
            console.error("Error starting video call:", error);
        }
    };

    return (
        <div>
            <div className={styles.chatContainer}>
                <div className={styles.header}>
                    <h4>Chat</h4>
                </div>
                <div className={styles.mainContent}>
                    <div className={styles.sidebar}>
                        <h5>Users</h5>
                        {users.length > 0 && (
                            <ul>
                                {users
                                    .filter((user) => user.username !== username)
                                    .map((user) => (
                                        <li
                                            key={user.id}
                                            className={styles.sidebarItem + (selectedUser === user.username ? ' ' + styles.active : '')}
                                        >
                                            <span 
                                                className={styles.userName}
                                                onClick={() => handleRecipientSelect(user.username)}
                                            >
                                                {user.username}
                                            </span>
                                            <button 
                                                className={styles.videoCallButton}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    startVideoCall(user.username);
                                                }}
                                                title="Start Video Call"
                                            >
                                                C
                                            </button>
                                        </li>
                                    ))}
                            </ul>
                        )}
                        {users.length === 0 && <p>No other users available.</p>}
                    </div>
                    <div className={styles.messages} style={chatBackgroundStyle}>
                        {!selectedUser && <p>Choose a User to start</p>}
                        {selectedUser && (
                            <div className={styles.privateChat}>
                                <div className={styles.chatHeader} onClick={goToUserProfile} style={{
                                    cursor: "pointer"
                                }}>
                                    Chat with {selectedUser}
                                </div>
                                <div className={styles.messagesContent}>
                                    {privateMessages[selectedUser] &&
                                        privateMessages[selectedUser].map((msg) => (
                                            <div
                                                key={msg.id ? msg.id : Math.random()}
                                                className={`${styles.messageContainer} ${msg.sender === username ? styles.sent : styles.received}`}>
                                                <div className={styles.sender}>{msg.sender}</div>
                                                <div className={styles.messageBubble}>
                                                    {(msg.isTranslated || (translateEnabled && msg.translatedContent))
                                                        ? msg.translatedContent
                                                        : msg.content}
                                                    <button
                                                        className={styles.translateButton}
                                                        onClick={() => {
                                                            if (msg.translatedContent) {
                                                                const updatedMessages = privateMessages[selectedUser].map(m =>
                                                                    m.id === msg.id ? { ...m, isTranslated: !m.isTranslated } : m);
                                                                setPrivateMessages(prev => ({
                                                                    ...prev,
                                                                    [selectedUser]: updatedMessages
                                                                }));
                                                            } else {
                                                                translateSingleMessage(msg.id, msg.content);
                                                            }
                                                        }}>
                                                        {msg.translatedContent
                                                            ? (msg.isTranslated ? "Show Original" : "Show Translation")
                                                            : "Translate"
                                                        }
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    }
                                    <div ref={messagesEndRef} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                {selectedUser && (
                    <div className={styles.inputContainer}>
                        <input
                            type="text"
                            className={styles.input}
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, selectedUser)}
                            placeholder={`Message to ${selectedUser}...`}
                        />
                        <button onClick={() => handleSendMessage(selectedUser)} className={styles.sendButton}>
                            Send
                        </button>
                    </div>
                )}
                {error && <div className={styles.error}>{error}</div>}
            </div>
        </div>
    );
};

export default Chatbox;