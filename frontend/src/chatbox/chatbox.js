import React, { useState, useEffect, useRef } from "react";
import styles from "./Chatbox.module.css";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

const SOCKET_URL = "/wss";

const Chatbox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [newMessage, setNewMessage] = useState("");
    const [username, setUsername] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [error, setError] = useState("");
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [privateMessages, setPrivateMessages] = useState({});
    const [translateEnabled, setTranslateEnabled] = useState(false);

    const messagesEndRef = useRef(null);
    const stompClientRef = useRef(null);

    const toggleTranslation = () => {
        setTranslateEnabled((prev) => !prev);
    };
    const chatBackgroundStyle = {
        backgroundImage: "url('/images/chat_2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      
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

    // Helper function to toggle chatbox
    const toggleChatbox = () => {
        setIsOpen((prev) => !prev);
        if (!isOpen) {
            fetchUsers();
        }
    };

    // Helper function to send a message
    const handleSendMessage = (receiver = null) => {
        if (newMessage.trim() && isLoggedIn && receiver) {
            const message = {
                content: newMessage,
                sender: username,
                receiver: receiver,
                type: "CHAT"
            };
            console.log("Sending message:", message);
            sendMessage(message);
            setNewMessage("");
            addPrivateMessage(receiver, message);
        }
    };

    // Helper function to handle Enter key press
    const handleKeyDown = (e, receiver = null) => {
        if (e.key === "Enter") {
            handleSendMessage(receiver);
        }
    };

    // Helper function to select username
    const handleUsernameSelect = (selectedUsername) => {
        if (selectedUsername) {
            console.log(`Username selected: ${selectedUsername}`);
            setUsername(selectedUsername);
            setIsLoggedIn(true);
            initializeWebSocket(selectedUsername);
        } else {
            setError("Please choose a valid username.");
        }
    };

    // Helper function to select recipient
    const handleRecipientSelect = (recipientUsername) => {
        console.log(`Selected recipient: ${recipientUsername}`);
        setSelectedUser(recipientUsername);
        if (!privateMessages[recipientUsername]) {
            fetchPrivateChatHistory(recipientUsername);
        }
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
                return updatedMessages;
            });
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
            const filteredUsers = isLoggedIn
                ? data.filter((user) => user.username !== username)
                : data;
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
        if (stompClientRef.current && isLoggedIn) {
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

    // Effect to fetch users when chatbox is open and logged in
    useEffect(() => {
        if (isOpen && isLoggedIn) {
            fetchUsers();
        }
    }, [isOpen, isLoggedIn]);

    // Effect to scroll to the latest message
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [privateMessages, selectedUser]);

    // Effect to log selected user
    useEffect(() => {
        console.log(`Selected User: ${selectedUser}`);
    }, [selectedUser]);

    useEffect(() => {
        const translateAllCurrentMessages = async () => {
            if (!selectedUser) return;
            const messages = privateMessages[selectedUser] || [];

            if (translateEnabled) {
                for (let msg of messages) {
                    if (!msg.translatedContent) {
                        // Originaltext ggf. merken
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

    // Cleanup WebSocket on component unmount
    useEffect(() => {
        return () => {
            disconnectWebSocket();
        };
    }, []);

    return (
        <div>
            {!isOpen && (
                <div className={styles.chatIcon} onClick={toggleChatbox}></div>
            )}
            {isOpen && !isLoggedIn && (
                <div className={styles.userSelection}>
                    <h4>Select Your Username</h4>
                    <ul className={styles.userList}>
                        {users.map((user) => (
                            <li
                                key={user.id}
                                className={styles.userItem}
                                onClick={() => handleUsernameSelect(user.username)}>
                                {user.username}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {isOpen && isLoggedIn && (
                <div className={styles.chatContainer}>
                    <div className={styles.header}>
                        <div>Chat</div>
                        <button className={styles.closeButton} onClick={toggleChatbox}>X
                        </button>
                    </div>
                    <div className={styles.mainContent}>
                        <div className={styles.sidebar}>
                            {/* <h5>Users</h5> */}
                            <div className={styles.chatHeader}>
                                Users
                            </div>

                            {users.length > 0 && (
                                <ul>
                                    {users.map((user) => (
                                        <li
                                            key={user.id}
                                            onClick={() => handleRecipientSelect(user.username)}
                                            className={
                                                selectedUser === user.username ? styles.active : ""
                                            }>
                                            {user.username}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {users.length === 0 && <p>No other users available.</p>}

                            <button onClick={toggleTranslation} style={{ marginTop: "1rem" }}>
                                {translateEnabled ? "Deactivate Translation" : "Activate Translation"}
                            </button>
                        </div>
                        <div className={styles.messages} style={chatBackgroundStyle}>
                            {!selectedUser && <p>Choose a User to start</p>}
                            {selectedUser && (
                                <div className={styles.privateChat}>
                                    <div className={styles.chatHeader}>
                                        Chat with {selectedUser}
                                    </div>
                                    <div className={styles.messagesContent}>
                                        {privateMessages[selectedUser] &&
                                            privateMessages[selectedUser].map((msg) => (
                                                <div
                                                    key={msg.id ? msg.id : Math.random()}
                                                    className={
                                                        msg.sender === username
                                                            ? styles.userMessage
                                                            : styles.otherMessage
                                                    }>
                                                    <div className={styles.messageContent}>
                                                        {/* <strong>{msg.sender}</strong>: */}
                                                        {
                                                            (translateEnabled && msg.translatedContent)
                                                                ? msg.translatedContent
                                                                : msg.content
                                                        }
                                                    </div>
                                                    <div className={styles.timestamp}>
                                                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
                    {isLoggedIn && selectedUser && (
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
            )}
        </div>
    );
};

export default Chatbox;
