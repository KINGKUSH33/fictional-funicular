import { useState, useRef, useEffect, useCallback } from 'react';
import './VideoChatPage.css';

export default function VideoChatPage() {
  const [status, setStatus] = useState('idle'); // idle | requesting | active | error
  const [errorMsg, setErrorMsg] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = useCallback(async () => {
    setStatus('requesting');
    setErrorMsg('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setStatus('active');
    } catch (err) {
      setStatus('error');
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setErrorMsg('Camera/microphone access was denied. Please allow access in your browser settings and try again.');
      } else if (err.name === 'NotFoundError') {
        setErrorMsg('No camera or microphone found. Please connect a device and try again.');
      } else {
        setErrorMsg(`Could not access media devices: ${err.message}`);
      }
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus('idle');
    setIsMuted(false);
    setIsCameraOff(false);
  }, []);

  const toggleMute = () => {
    if (!streamRef.current) return;
    const audioTracks = streamRef.current.getAudioTracks();
    audioTracks.forEach((t) => { t.enabled = !t.enabled; });
    setIsMuted((prev) => !prev);
  };

  const toggleCamera = () => {
    if (!streamRef.current) return;
    const videoTracks = streamRef.current.getVideoTracks();
    videoTracks.forEach((t) => { t.enabled = !t.enabled; });
    setIsCameraOff((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      // Clean up on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  return (
    <div className="videochat-page">
      <div className="videochat-header">
        <h1>📹 Video Chat</h1>
        <p>Start your camera and microphone for a live video call</p>
      </div>

      <div className="videochat-layout">
        {/* Main video area */}
        <div className="video-stage">
          <div className={`video-frame ${status === 'active' && isCameraOff ? 'cam-off' : ''}`}>
            {status !== 'active' ? (
              <div className="video-idle">
                {status === 'requesting' && (
                  <>
                    <div className="spinner" />
                    <p>Requesting camera access…</p>
                  </>
                )}
                {status === 'idle' && (
                  <>
                    <span>📹</span>
                    <p>Your video feed will appear here</p>
                  </>
                )}
                {status === 'error' && (
                  <>
                    <span>⚠️</span>
                    <p className="error-text">{errorMsg}</p>
                  </>
                )}
              </div>
            ) : (
              <>
                <video ref={videoRef} autoPlay muted playsInline className={isCameraOff ? 'hidden' : ''} />
                {isCameraOff && (
                  <div className="cam-off-overlay">
                    <span>📷</span>
                    <p>Camera is off</p>
                  </div>
                )}
                <div className="video-label">You (Local Preview)</div>
              </>
            )}
          </div>

          {/* Placeholder remote video */}
          {status === 'active' && (
            <div className="video-frame remote-frame">
              <div className="video-idle waiting">
                <span>👤</span>
                <p>Waiting for someone to connect…</p>
                <span className="waiting-hint">Share this page with a friend to connect!</span>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="video-controls">
          {status !== 'active' ? (
            <button
              className="start-btn"
              onClick={startCamera}
              disabled={status === 'requesting'}
            >
              {status === 'requesting' ? 'Starting…' : '📹 Start Video Chat'}
            </button>
          ) : (
            <div className="active-controls">
              <button
                className={`control-btn ${isMuted ? 'off' : ''}`}
                onClick={toggleMute}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? '🔇' : '🎤'}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                className={`control-btn ${isCameraOff ? 'off' : ''}`}
                onClick={toggleCamera}
                title={isCameraOff ? 'Turn on camera' : 'Turn off camera'}
              >
                {isCameraOff ? '📷' : '🎥'}
                <span>{isCameraOff ? 'Turn Camera On' : 'Turn Camera Off'}</span>
              </button>
              <button className="control-btn end-btn" onClick={stopCamera} title="End call">
                📵
                <span>End Call</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info cards */}
      <div className="videochat-info">
        <div className="info-card">
          <span>🔒</span>
          <h4>Private &amp; Secure</h4>
          <p>Your video stays local. No data is recorded or sent to our servers.</p>
        </div>
        <div className="info-card">
          <span>🌐</span>
          <h4>Browser Native</h4>
          <p>Powered by WebRTC — no plugins or downloads required.</p>
        </div>
        <div className="info-card">
          <span>🎛️</span>
          <h4>Full Controls</h4>
          <p>Mute, turn off camera, or end the call at any time.</p>
        </div>
      </div>
    </div>
  );
}
