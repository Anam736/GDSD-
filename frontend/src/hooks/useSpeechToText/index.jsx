import React, { useEffect, useRef, useState } from "react";

const useSpeechToText = (options) => {
  const [isListening, setIsListening] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) {
      console.log("Speech Recognition is not supported");
      return;
    }
    recognitionRef.current = new window.webkitSpeechRecognition();
    const voiceDetection = recognitionRef.current;
    voiceDetection.interimResults = options.interimResults || true;
    voiceDetection.lang = options.lang || "en-US";
    voiceDetection.continuous = options.continuous || true;

    if ("webkitSpeechGrammarList" in window) {
      const grammar = "#JSGF V1.0;";
      const voiceDetectionList = new window.webkitSpeechGrammarList();
      voiceDetectionList.addFromString(grammar, 1);
      voiceDetection.grammars = voiceDetectionList;
    }

    voiceDetection.onresult = (event) => {
      let txt = "";
      for (let i = 0; i < event.results.length; i++) {
        txt += event.results[i][0].transcript;
      }
      setTranscription(txt);
    };

    voiceDetection.onerror = (event) => {
      switch (event.error) {
        case "no-speech":
          setErrorMessage("No speech detected. Please try again later.");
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

    voiceDetection.onend = () => {
      setIsListening(false);
      setTranscription("");
    };

    return () => {
      voiceDetection.stop();
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start();
      setIsListening(true);
      setErrorMessage("");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const checkForSimilarCommands = (transcription) => {
    const commandsTranscription = transcription.toLowerCase().trim();

    const commandVariantsforResetting = [
      "reset all filters",
      "clear all filters",
      "delete all filters",
      "remove all filters",
      "erase all filters",
      "eliminate all filters",
      "get rid of all filters",
    ];

    const commandVariantsforStopping = [
      "stop",
      "halt",
      "end",
      "pause",
      "finish",
      "exit",
    ];

    if (
      commandVariantsforResetting.some((cmd) =>
        commandsTranscription.includes(cmd)
      )
    ) {
      options.onResetFilters?.();
      stopListening();
      return true;
    }
    if (
      commandVariantsforStopping.some((cmd) =>
        commandsTranscription.includes(cmd)
      )
    ) {
      stopListening();
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (!transcription) return;

    let finalTranscription = transcription.toLowerCase().trim();

    if (checkForSimilarCommands(finalTranscription)) {
      return;
    }

    finalTranscription = finalTranscription.replace(
      /\b\d{1,3}(?:,\d{3})*\b/g,
      (match) => {
        return match.replace(/,/g, "");
      }
    );

    const listingCommandMatches = finalTranscription.matchAll(
      /set\s+(min|minimum|max|maximum|distance|size|available|availability|furnished|furnishment)\s*(?:price|cost|rent)?\s*to\s*(\d+|yes|no)/g
    );

    for (const match of listingCommandMatches) {
      const commandKey = match[1];
      let commandValue = isNaN(match[2]) ? match[2] === "yes" : parseInt(match[2]);

      switch (commandKey) {
        case "min":
        case "minimum":
          if (commandValue > 9999) {
            break;
          }
          options.onSetMinPrice?.(commandValue);
          break;
        case "max":
        case "maximum":
          if (commandValue > 9999) {
            break;
          }
          options.onSetMaxPrice?.(commandValue);
          break;
        case "distance":
          options.onSetDistance?.(commandValue);
          break;
        case "size":
          options.onSetSize?.(commandValue);
          break;
        case "available":
        case "availability":
          options.onSetAvailable?.(commandValue);
          break;
        case "furnished":
        case "furnishment":
          options.onSetFurnished?.(commandValue);
          break;
        default:
          break;
      }
    }
  }, [transcription]);

  return {
    isListening,
    startListening,
    stopListening,
    errorMessage,
  };
};

export default useSpeechToText;