import React, { useState, useEffect, useRef } from "react"
import styles from "./Chatbox.module.css"
import SockJS from "sockjs-client"
import { Client } from "@stomp/stompjs"

const SOCKET_URL = "http://localhost:8080/wss"

const Chatbox = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { content: "Hello there", sender: "system", type: "JOIN" },
    { content: "How can we help you?", sender: "system", type: "JOIN" }
  ])
  const [newMessage, setNewMessage] = useState("")
  const [username, setUsername] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState("")

  const messagesEndRef = useRef(null)
  const stompClientRef = useRef(null)

  const toggleChatbox = () => setIsOpen(!isOpen)

  const handleSendMessage = () => {
    if (newMessage.trim() && isLoggedIn) {
      const updatedMessages = messages.concat({
        content: newMessage,
        sender: username,
        type: "CHAT"
      })
      setMessages(updatedMessages)
      sendMessage(newMessage)
      setNewMessage("")
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const handleUsernameSubmit = () => {
    if (username.trim()) {
      setIsOpen(true)
      initializeWebSocket()
    } else {
      setError("Username cannot be empty.")
    }
  }

  const handleUsernameKeyDown = (e) => {
    if (e.key === "Enter") {
      handleUsernameSubmit()
    }
  }

  function initializeWebSocket() {
    const socket = new SockJS(SOCKET_URL)
    const client = new Client({
      webSocketFactory: function () {
        return socket
      },
      reconnectDelay: 5000,
      onConnect: function () {
        setError("")
        addUser(username, client)
        client.subscribe("/topic/public", function (msg) {
          const receivedMessage = JSON.parse(msg.body)
          if (!(receivedMessage.type === "CHAT" && receivedMessage.sender === username)) {
            setMessages(function (prevMessages) {
              return prevMessages.concat({
                content: receivedMessage.content,
                sender: receivedMessage.sender,
                type: receivedMessage.type
              })
            })
          }
        })
      },
      onStompError: function (frame) {
        setError("Connection error: " + frame.headers["message"])
      },
      onWebSocketClose: function () {
        setError("Connection to the server lost.")
      }
    })

    client.activate()
    stompClientRef.current = client
    fetchChatHistory()
  }

  function disconnectWebSocket() {
    if (stompClientRef.current) {
      stompClientRef.current.deactivate()
      stompClientRef.current = null
    }
  }

  function addUser(username, client) {
    const chatMessage = { sender: username, type: "JOIN" }
    client.publish({
      destination: "/app/chat.addUser",
      body: JSON.stringify(chatMessage)
    })
    setIsLoggedIn(true)
  }

  async function fetchChatHistory() {
    try {
      const response = await fetch("http://localhost:8080/api/chat/history")
      if (!response.ok) {
        throw new Error("Error loading chat history")
      }
      const data = await response.json()
      data.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
      const formattedMessages = data.map(function (msg) {
        return {
          content: msg.content,
          sender: msg.sender,
          type: msg.type
        }
      })
      setMessages(formattedMessages)
    } catch (err) {
      setError("Error loading chat history")
    }
  }

  function sendMessage(content) {
    if (stompClientRef.current && isLoggedIn) {
      const chatMessage = { sender: username, content: content, type: "CHAT" }
      stompClientRef.current.publish({
        destination: "/app/chat.sendMessage",
        body: JSON.stringify(chatMessage)
      })
    }
  }

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  return (
      <div className={styles.chatContainer}>
        {!isOpen && (
            <div className={styles.chatIcon} onClick={toggleChatbox}>
              💬
            </div>
        )}
        {isOpen && (
            <div className={styles.chatbox}>
              <div className={styles.header}>
                <h4>Chat</h4>
                <button className={styles.closeButton} onClick={toggleChatbox}>✖</button>
              </div>
              <div className={styles.messages}>
                {!isLoggedIn && (
                    <div>
                      <h5>Enter your username</h5>
                      <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          onKeyDown={handleUsernameKeyDown}
                          placeholder="Username"
                          className={styles.input}
                      />
                      <button onClick={handleUsernameSubmit} className={styles.sendButton}>
                        Enter
                      </button>
                    </div>
                )}
                {isLoggedIn &&
                    messages.map(function (message, index) {
                      let messageClass = styles.otherMessage
                      if (message.sender === username) {
                        messageClass = styles.userMessage
                      } else if (message.type === "JOIN" || message.type === "LEAVE") {
                        messageClass = styles.systemMessage
                      }
                      return (
                          <div key={index} className={styles.message + " " + messageClass}>
                            {message.type === "JOIN" && <em>{message.sender} ist dem Chat beigetreten.</em>}
                            {message.type === "LEAVE" && <em>{message.sender} hat den Chat verlassen.</em>}
                            {message.type === "CHAT" && (
                                <span><strong>{message.sender}</strong>: {message.content}</span>
                            )}
                          </div>
                      )
                    })}
                <div ref={messagesEndRef} />
              </div>
              {isLoggedIn && (
                  <div className={styles.inputContainer}>
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        className={styles.input}
                    />
                    <button onClick={handleSendMessage} className={styles.sendButton}>Send</button>
                  </div>
              )}
            </div>
        )}
      </div>
  )
}

export default Chatbox
