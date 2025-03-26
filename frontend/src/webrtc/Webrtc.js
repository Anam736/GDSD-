import React, { useState, useEffect, useRef } from "react";
import "./Webrtc.css";

export default function WebRTCComponent() {
  // States for signaling
  const [clientId, setClientId] = useState("");
  const [targetId, setTargetId] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  // Automatically selected camera (Device-ID) and list for manual selection
  const [chosenDeviceId, setChosenDeviceId] = useState(null);
  const [videoDevices, setVideoDevices] = useState([]);
  const [deviceMenuVisible, setDeviceMenuVisible] = useState(false);

  // Refs for video elements, PeerConnection and WebSocket
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const sockRef = useRef(null);

  // Additional refs for current IDs
  const clientIdRef = useRef("");
  const targetIdRef = useRef("");

  // ICE candidate buffer for when remoteDescription is not yet set
  const pendingCandidatesRef = useRef([]);

  // Helper function: Send message via WebSocket
  function sendWS(message) {
    const json = JSON.stringify(message);
    if (!sockRef.current) {
      console.log("WebSocket not defined");
      return;
    }
    if (sockRef.current.readyState !== WebSocket.OPEN) {
      setTimeout(() => sendWS(message), 100);
      return;
    }
    sockRef.current.send(json);
  }

  function updateStatus(msg) {
    setStatusMessage(msg);
  }

  async function pickCameraDevice() {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const videoDevices = [];
    
    for (let i = 0; i < devices.length; i++) {
      if (devices[i].kind === "videoinput") {
        videoDevices.push(devices[i]);
      }
    }
    
    let webcamDevice = null;
    for (let i = 0; i < videoDevices.length; i++) {
      if (videoDevices[i].label.toLowerCase().includes("webcam")) {
        webcamDevice = videoDevices[i];
        break;
      }
    }
    // If no webcam is found, look for the first device
    if (!webcamDevice && videoDevices.length > 0) {
      webcamDevice = videoDevices[0];
    }
    
    if (!webcamDevice) {
      console.log("No suitable camera found.");
      return null;
    }
    return webcamDevice.deviceId;
  }

  async function initializeCameraControls() {
    try {
      console.log("Initializing camera and audio...");
      let stream = null;
      
      try {
        const deviceId = await pickCameraDevice();
        console.log("Selected camera device ID:", deviceId);
        
        if (deviceId) {
          setChosenDeviceId(deviceId);
          stream = await navigator.mediaDevices.getUserMedia({
            video: { deviceId: { exact: deviceId } },
            audio: true  // Audio is enabled by default
          });
          console.log("Camera and microphone initialized with deviceId=" + deviceId);
        } else {
          throw new Error("No suitable camera found");
        }
      } catch (initialErr) {
        console.error("Error with specific camera:", initialErr);
        // Fallback to any camera
        console.log("Fallback to default camera: " + initialErr);
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });
        console.log("Fallback camera initialized");
      }
      
      if (stream && localVideoRef.current) {
        console.log("Setting stream to video element:", stream);
        localVideoRef.current.srcObject = stream;
        
        // Force the video to play with explicit error handling
        try {
          await localVideoRef.current.play();
          console.log("Video playback started successfully");
        } catch (playErr) {
          console.error("Error starting video playback:", playErr);
          console.log("Video play error: " + playErr);
        }
      } else {
        console.error("No stream or no video element reference");
      }
    } catch (err) {
      console.error("Error initializing camera:", err);
      console.log("Error initializing camera: " + err);
    }
  }

  async function createPeerConnection() {
    const configuration = {
      iceTransportPolicy: "relay",
      bundlePolicy: "max-bundle",
      rtcpMuxPolicy: "require",
      iceCandidatePoolSize: 0,
      iceServers: [
        {
          urls: ["turn:52.232.126.79:3478?transport=udp"],
          username: "user",
          credential: "password"
        }
      ]  
    };

    const pc = new RTCPeerConnection(configuration);
    peerConnectionRef.current = pc;

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        sendWS({
          type: "ice-candidate",
          candidate: event.candidate,
          target: targetIdRef.current,
          from: clientIdRef.current
        });
        console.log("ICE candidate sent to: " + targetIdRef.current);
      }
    };

    pc.oniceconnectionstatechange = () => {
      console.log("ICE Status: " + pc.iceConnectionState);
      updateStatus("ICE Status: " + pc.iceConnectionState);
      
      // Close window automatically when connection is disconnected
      if (pc.iceConnectionState === "disconnected" || 
          pc.iceConnectionState === "failed" || 
          pc.iceConnectionState === "closed") {
        console.log("Connection terminated. Window will close...");
        setTimeout(() => window.close(), 1500); //Wait until closing the window
      }
    };

    pc.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
      console.log("Remote Stream received");
    };

    try {
      const deviceId = chosenDeviceId || "";
      const stream = await navigator.mediaDevices.getUserMedia({
        video: deviceId ? { deviceId: { exact: deviceId } } : true,
        audio: true
      });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      
      const tracks = stream.getTracks();
      for (let i = 0; i < tracks.length; i++) {
        pc.addTrack(tracks[i], stream);
      }
      
      console.log("Local stream added (deviceId=" + deviceId + ")");
    } catch (err) {
      console.log("Error creating stream: " + err);
    }
  }

  // Process buffered ICE candidates
  async function flushPendingCandidates() {
    if (peerConnectionRef.current && peerConnectionRef.current.remoteDescription) {
      for (let i = 0; i < pendingCandidatesRef.current.length; i++) {
        const candidate = pendingCandidatesRef.current[i];
        try {
          await peerConnectionRef.current.addIceCandidate(candidate);
          console.log("Buffered ICE candidate added.");
        } catch (err) {
          console.log("Error adding buffered ICE candidate: " + err);
        }
      }
      pendingCandidatesRef.current = [];
    }
  }

  function initializeWebSocket(clientIdFromPrompt) {
    const sock = new WebSocket("wss://sturent.westeurope.cloudapp.azure.com/ws-signaling/");
    sockRef.current = sock;
    sock.onopen = () => {
      console.log("WebSocket connected");
      registerClient(clientIdFromPrompt);
    };
    sock.onmessage = (event) => {
      let message;
      try {
        message = JSON.parse(event.data);
      } catch (e) {
        console.error("Error parsing message", e);
        return;
      }
      console.log("Message received: " + message.type);
      switch (message.type) {
        case "offer":
          handleOffer(message);
          break;
        case "answer":
          handleAnswer(message);
          break;
        case "ice-candidate":
          handleIceCandidate(message);
          break;
        default:
          break;
      }
    };
    sock.onclose = () => {
      console.log("WebSocket connection closed");
    };
    sock.onerror = (error) => {
      console.log("WebSocket error: " + error);
    };
  }

  function registerClient(id) {
    sendWS({ type: "register", id: id });
  }

  async function handleOffer(message) {
    console.log("Offer received from " + message.from);
    if (!peerConnectionRef.current) {
      await createPeerConnection();
    }
    try {
      await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(message.sdp));
      await flushPendingCandidates();
      const answer = await peerConnectionRef.current.createAnswer();
      await peerConnectionRef.current.setLocalDescription(answer);
      sendWS({
        type: "answer",
        sdp: answer,
        target: message.from,
        from: clientIdRef.current
      });
      console.log("Answer sent to: " + message.from);
    } catch (err) {
      console.log("Error handling offer: " + err);
    }
  }

  async function handleAnswer(message) {
    console.log("Answer received from " + message.from);
    try {
      await peerConnectionRef.current?.setRemoteDescription(new RTCSessionDescription(message.sdp));
      console.log("Remote Description set");
      await flushPendingCandidates();
    } catch (err) {
      console.log("Error handling answer: " + err);
    }
  }

  async function handleIceCandidate(message) {
    const candidate = new RTCIceCandidate(message.candidate);
    if (!peerConnectionRef.current || !peerConnectionRef.current.remoteDescription) {
      pendingCandidatesRef.current.push(candidate);
      console.log("ICE candidate buffered, remoteDescription is null.");
      return;
    }
    try {
      await peerConnectionRef.current.addIceCandidate(candidate);
      console.log("ICE candidate added from: " + message.from);
    } catch (err) {
      console.log("Error handling ICE candidate: " + err);
    }
  }

  async function startConnection() {
    if (!peerConnectionRef.current) {
      await createPeerConnection();
    }
    try {
      const offer = await peerConnectionRef.current.createOffer();
      await peerConnectionRef.current.setLocalDescription(offer);
      sendWS({
        type: "offer",
        sdp: offer,
        target: targetIdRef.current,
        from: clientIdRef.current
      });
      console.log("Offer sent to: " + targetIdRef.current);
    } catch (err) {
      console.log("Error establishing connection: " + err);
    }
  }

  //  Device selection menu 
  async function showDeviceMenu() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const vids = [];
      
      // Include all video input devices
      for (let i = 0; i < devices.length; i++) {
        const d = devices[i];
        if (d.kind === "videoinput") {
          vids.push(d);
        }
      }
      
      setVideoDevices(vids);
      setDeviceMenuVisible(true);
    } catch (err) {
      console.log("Error listing devices: " + err);
    }
  }

  function closeDeviceMenu() {
    setDeviceMenuVisible(false);
  }

  async function selectDevice(deviceId) {
    setChosenDeviceId(deviceId);
    closeDeviceMenu();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: { exact: deviceId } },
        audio: true
      });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      if (peerConnectionRef.current) {
        const senders = peerConnectionRef.current.getSenders();
        const videoTrack = stream.getVideoTracks()[0];
        const videoSender = senders.find(s => s.track && s.track.kind === "video");
        if (videoSender) {
          await videoSender.replaceTrack(videoTrack);
        }
      }
      console.log("Camera switched to: " + deviceId);
    } catch (err) {
      console.log("Error switching camera: " + err);
    }
  }

  // Add a new method to render device items using standard React patterns
  function renderDeviceItems() {
    const deviceItems = [];
    for (let idx = 0; idx < videoDevices.length; idx++) {
      const device = videoDevices[idx];
      deviceItems.push(
        <div 
          key={device.deviceId} 
          className="device-item" 
          onClick={function() { selectDevice(device.deviceId); }}
        >
          {device.label || `Camera ${idx + 1}`}
        </div>
      );
    }
    return deviceItems;
  }

  useEffect(() => {
    console.log("WebRTC component mounting");
    
    // Add this to check if camera APIs are available
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      console.error("getUserMedia is not supported in this browser");
      return;
    }
    
    try {
      const params = new URLSearchParams(window.location.search);
      
      // Get clientId and targetId from URL parameters
      const cId = params.get("clientId");
      const tId = params.get("targetId");

      console.log("URL Parameters - Client ID:", cId, "Target ID:", tId);
      
      // If both parameters exist in the URL, use them directly
      if (cId && tId) {
        setClientId(cId);
        setTargetId(tId);
        clientIdRef.current = cId;
        targetIdRef.current = tId;
        
        updateStatus(`Establishing connection: ${cId} → ${tId}`);
        initializeWebSocket(cId);
        initializeCameraControls();
        updateStatus(`Ready for video call with ${tId}. Click "Call" to start!`);
      } else {
        // Fall back to prompts if parameters are missing
        const promptedClientId = prompt("Your ID (e.g. client1):") || "client1";
        const promptedTargetId = prompt("Target ID (e.g. client2):") || "client2";
        
        setClientId(promptedClientId);
        setTargetId(promptedTargetId);
        clientIdRef.current = promptedClientId;
        targetIdRef.current = promptedTargetId;
        
        updateStatus("Connecting...");
        initializeWebSocket(promptedClientId);
        initializeCameraControls();
        updateStatus("Ready - Click \"Call\" to start!");
      }
    } catch (error) {
      console.error("Error in WebRTC component initialization:", error);
    }

    return function cleanup() {
      if (localVideoRef.current && localVideoRef.current.srcObject) {
        const tracks = localVideoRef.current.srcObject.getTracks();
        for (let i = 0; i < tracks.length; i++) {
          tracks[i].stop();
        }
      }
    };
  }, []);

  // Function to end call and close window
  function endCall() {
    console.log("Ending call...");
    
    // Close any active connections
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
    }
    
    // Close the browser window
    window.close();
  }

  return (
    <div className="webrtc-container">
      <h1 className="webrtc-title">Video Call</h1>

      <div className="call-info">
        <p><strong>You:</strong> {clientId || "Not set"}</p>
        <p><strong>Calling:</strong> {targetId || "Not set"}</p>
        <p className="status-text"><strong>Status:</strong> {statusMessage}</p>
      </div>
      
      <div className="video-container">
        <video ref={remoteVideoRef} id="remoteVideo" autoPlay playsInline />
        <video ref={localVideoRef} id="localVideo" autoPlay muted playsInline />
      </div>
      
      <div className="control-container">
        <button onClick={startConnection} className="call-button green-button" title="Start Call">
          Call
        </button>

        <button onClick={showDeviceMenu} className="call-button blue-button" title="Change Camera">
          Settings
        </button>

        <button onClick={endCall} className="call-button red-button" title="End Call">
          Hang up
        </button>
      </div>

      {deviceMenuVisible && (
        <div className="device-menu-overlay">
          <div className="device-menu">
            <h3>Select Camera</h3>
            {renderDeviceItems()}
            <button onClick={closeDeviceMenu}>Close</button>
          </div>
        </div>
      )}
      
    </div>
  );
}
