import React, { useEffect, useState } from "react";
import { FaCommentDots, FaRobot, FaTimes } from "react-icons/fa";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);

  const API_KEY = "AIzaSyDMcinRo6OIloIK7hGYXxKnYgl8sTlPCKk";
  const MODEL_NAMES = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"];

  useEffect(() => {
    const promptTimer = window.setTimeout(() => setShowPrompt(false), 7000);

    return () => window.clearTimeout(promptTimer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    setShowPrompt(false);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const userInput = input;
    setInput("");
    setIsGenerating(true);

    try {
      let lastError = "Gemini API request failed.";
      let botText = "";

      for (const modelName of MODEL_NAMES) {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [{ text: userInput }],
                },
              ],
            }),
          }
        );

        const responseText = await res.text();
        const data = responseText ? JSON.parse(responseText) : {};

        if (!res.ok) {
          lastError = data?.error?.message || lastError;
          continue;
        }

        botText =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Sorry, I couldn't generate a reply right now.";
        break;
      }

      if (!botText) {
        throw new Error(lastError);
      }

      const botMessage = { sender: "bot", text: botText };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorText = error instanceof Error ? error.message : "Error connecting to AI.";
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: errorText },
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      {showPrompt && !isOpen && (
        <button
          type="button"
          onClick={toggleChat}
          className="chatbot-prompt"
          aria-label="Open chatbot"
        >
          <span className="chatbot-prompt-badge">
            <FaCommentDots />
          </span>
          <span>
            Need help? <strong>Chat with MindFlo</strong>
          </span>
        </button>
      )}

      {/* Floating Button */}
      <div className="chatbot-launcher-wrap">
        <span className="chatbot-pulse-ring" aria-hidden="true" />
        <button
          type="button"
          onClick={toggleChat}
          className={`chatbot-launcher ${isOpen ? "is-open" : ""}`}
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        >
          <FaRobot className="chatbot-launcher-icon" />
        </button>
      </div>

      {isOpen && (
        <button
          type="button"
          className="chatbot-backdrop"
          onClick={toggleChat}
          aria-label="Close chatbot overlay"
        />
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="chatbot-window"
        >
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-title">
              <span className="chatbot-header-icon">
                <FaRobot />
              </span>
              <div>
                <span>AI Assistant</span>
                <p>Ask anything about your wellbeing</p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleChat}
              aria-label="Close chatbot"
              className="chatbot-close-button"
            >
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chatbot-message ${msg.sender === "user" ? "user" : "bot"}`}
              >
                <span className="chatbot-message-bubble">{msg.text}</span>
              </div>
            ))}

            {isGenerating && (
              <div className="chatbot-message bot">
                <span className="chatbot-message-bubble typing">
                  <span>Typing</span>
                  <span className="chatbot-typing-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="chatbot-input-row">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="chatbot-input"
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="chatbot-send-button"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;