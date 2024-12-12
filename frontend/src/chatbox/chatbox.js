import React, { useState, useEffect, useRef } from "react";
import styles from "./Chatbox.module.css";

const Chatbox = () => {
  const [isOpen, setIsOpen] = useState(false); // To toggle the chatbox visibility
  const [messages, setMessages] = useState([
    { text: "Hello there", sender: "system" },
    { text: "How can we help you?", sender: "system" },
  ]); // Pre-populate with initial messages
  const [newMessage, setNewMessage] = useState(""); // To handle the input

  const messagesEndRef = useRef(null); // Reference to the bottom of the messages container

  const toggleChatbox = () => setIsOpen(!isOpen);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add user message to messages array
      setMessages([...messages, { text: newMessage, sender: "user" }]);
      const userMessage = newMessage; // Capture the message
      setNewMessage("");

      // Simulate a system reply
      setTimeout(() => {
        setMessages((prevMessages) => [
          ...prevMessages,
          { text: generateSystemReply(userMessage), sender: "system" },
        ]);
      }, 1000); // 1 second delay
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const generateSystemReply = (userMessage) => {
    // Customize the system's response logic here
    return "Thank you for your message! We'll assist you shortly.";
  };

  useEffect(() => {
    // Scroll to the bottom whenever messages change
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className={styles.chatContainer}>
      {/* Chat Icon */}
      {!isOpen && (
        <div className={styles.chatIcon} onClick={toggleChatbox}>
          💬
        </div>
      )}

      {/* Chatbox */}
      {isOpen && (
        <div className={styles.chatbox}>
          <div className={styles.header}>
            <h4>Chat</h4>
            <button className={styles.closeButton} onClick={toggleChatbox}>
              ✖
            </button>
          </div>
          <div className={styles.messages}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.message} ${
                  message.sender === "user"
                    ? styles.userMessage
                    : styles.systemMessage
                }`}
              >
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} /> {/* Placeholder for scrolling */}
          </div>
          <div className={styles.inputContainer}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyDown} // Added the Enter key functionality
              placeholder="Type a message..."
              className={styles.input}
            />
            <button onClick={handleSendMessage} className={styles.sendButton}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbox;
