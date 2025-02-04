// VoiceAssistant.js
import React, { useState, useEffect } from 'react';

function VoiceAssistant({ onTranscription }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  let recognition;
  
  if ('webkitSpeechRecognition' in window) {
    recognition = new window.webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
  }

  const startListening = () => {
    if (recognition) {
      recognition.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
    }
  };

  useEffect(() => {
    if (recognition) {
      recognition.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            setTranscript((prev) => prev + result[0].transcript + ' ');
            onTranscription(result[0].transcript);
          } else {
            interimTranscript += result[0].transcript;
          }
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
    }

    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
  }, []);

  return (
    <div className="voice-assistant">
      <button onClick={isListening ? stopListening : startListening} className="mic-button">
        {isListening ? '🎙️ Stop Listening' : '🎤 Start Talking'}
      </button>
      <div className="transcript-box">
        <p>{transcript || 'Your speech will appear here...'}</p>
      </div>
    </div>
  );
}

export default VoiceAssistant;
