import React, { useEffect, useRef, useState, useCallback } from "react";

const useSpeechToText = (options) => {
  const [isListening, setIsListening] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const recgonitionRef = useRef(null);
  const [commands, setCommands] = useState(["stop", "delete"]);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) {
      console.log("Speech Recognition is not supported");
      return;
    }
    recgonitionRef.current = new window.webkitSpeechRecognition();
    const recognition = recgonitionRef.current;
    recognition.interimResults = options.interimResults || true;
    recognition.lang = options.lang || "en-US";
    recognition.continuous = options.continuous || true;

    if ("webkitSpeechGrammarList" in window) {
      const grammar = `#JSGF V1.0; grammar commands; public <commands> = ${commands.join(
        " | "
      )};`;
      const speechRecognitionList = new window.webkitSpeechGrammarList();
      speechRecognitionList.addFromString(grammar, 1);
      recognition.grammars = speechRecognitionList;
    }

    recognition.onresult = (event) => {
      let txt = "";
      for (let i = 0; i < event.results.length; i++) {
        txt += event.results[i][0].transcript;
      }
      setTranscription(txt);
    };

    recognition.onerror = (event) => {
      switch (event.error) {
        case "no-speech":
          setErrorMessage("No speech detected.");
          setTimeout(() => {
            recognition.start(); 
          }, 1000);
          break;

        case "audio-capture":
          setErrorMessage(
            "Microphone or audio capture issue. Please check your device."
          );
          break;

        case "network":
          setErrorMessage("Network issue. Please check your connection.");
          break;

        case "not-allowed":
          setErrorMessage("Permission to access the microphone was denied.");
          break;

        case "service-not-allowed":
          setErrorMessage("Speech recognition service is unavailable.");
          break;

        default:
          setErrorMessage("An unexpected error occurred.");
          break;
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      setTranscription("");
    };

    return () => {
      recognition.stop();
    };
  }, []);

  const startListening = () => {
    if (recgonitionRef.current && !isListening) {
      recgonitionRef.current.start();
      setIsListening(true);
      setErrorMessage("");
    }
  };

  const stopListening = () => {
    if (recgonitionRef.current && isListening) {
      recgonitionRef.current.stop();
      setIsListening(false);
    }
  };

  return {
    isListening,
    transcription,
    startListening,
    stopListening,
    commands,
    setTranscription,
    errorMessage,
  };
};

export default useSpeechToText;