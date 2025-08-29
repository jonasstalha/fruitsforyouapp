import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cameraManager } from "@/lib/camera";

interface QRScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
  onSwitchToManual: () => void;
}

export function QRScanner({ onScan, onClose, onSwitchToManual }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    initializeCamera();
    
    return () => {
      cameraManager.stopCamera();
    };
  }, []);

  const initializeCamera = async () => {
    const permission = await cameraManager.requestPermission();
    setHasPermission(permission.granted);
    
    if (permission.granted && videoRef.current) {
      const success = await cameraManager.startCamera(videoRef.current);
      if (success) {
        setIsScanning(true);
        startQRDetection();
      }
    }
  };

  const startQRDetection = () => {
    // Simulate QR code detection with interval
    const interval = setInterval(() => {
      // In a real implementation, this would use a QR code detection library
      // For now, we'll simulate scanning after 3 seconds
      if (Math.random() > 0.95) {
        const mockQRData = "AV12345"; // Simulate finding a QR code
        onScan(mockQRData);
        clearInterval(interval);
      }
    }, 100);

    // Auto-cleanup after 30 seconds
    setTimeout(() => clearInterval(interval), 30000);
  };

  const handleRequestPermission = async () => {
    const permission = await cameraManager.requestPermission();
    setHasPermission(permission.granted);
    
    if (permission.granted && videoRef.current) {
      const success = await cameraManager.startCamera(videoRef.current);
      if (success) {
        setIsScanning(true);
        startQRDetection();
      }
    }
  };

  const toggleFlash = async () => {
    await cameraManager.toggleFlash();
    setFlashEnabled(!flashEnabled);
  };

  if (hasPermission === null) {
    return (
      <div className="absolute inset-0 bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Initializing camera...</p>
        </div>
      </div>
    );
  }

  if (!hasPermission) {
    return (
      <div className="absolute inset-0 bg-black scan-overlay">
        <div className="flex items-center justify-center h-full p-6">
          <div className="camera-permission rounded-2xl p-8 max-w-sm text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-card-foreground mb-2">Camera Access Required</h3>
            <p className="text-muted-foreground mb-6">Allow camera access to scan QR codes and trace your products.</p>
            <div className="space-y-3">
              <Button 
                onClick={handleRequestPermission}
                className="w-full bg-primary text-primary-foreground"
                data-testid="button-allow-camera"
              >
                Allow Camera Access
              </Button>
              <Button 
                onClick={onSwitchToManual}
                variant="secondary"
                className="w-full"
                data-testid="button-manual-entry"
              >
                Use Manual Entry Instead
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-black">
      {/* Camera preview */}
      <video 
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
        muted
      />
      
      {/* Camera placeholder when not ready */}
      {!isScanning && (
        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
          <div className="text-white text-center">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p>Camera Preview</p>
            <span className="text-sm opacity-75">WebRTC camera stream</span>
          </div>
        </div>
      )}

      {/* Scan overlay */}
      <div className="absolute inset-0 scan-overlay">
        {/* Header */}
        <div className="flex items-center justify-between p-4 pt-16">
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center"
            data-testid="button-close-scanner"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="text-white font-semibold">Scan QR Code</h2>
          <button 
            onClick={toggleFlash}
            className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center"
            data-testid="button-toggle-flash"
          >
            <svg className={`w-6 h-6 text-white ${flashEnabled ? 'text-yellow-400' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>
        </div>

        {/* Scan frame */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="relative">
            <div className="w-64 h-64 scan-frame rounded-2xl relative">
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-6 h-6 border-l-4 border-t-4 border-primary rounded-tl-lg"></div>
              <div className="absolute top-2 right-2 w-6 h-6 border-r-4 border-t-4 border-primary rounded-tr-lg"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 border-l-4 border-b-4 border-primary rounded-bl-lg"></div>
              <div className="absolute bottom-2 right-2 w-6 h-6 border-r-4 border-b-4 border-primary rounded-br-lg"></div>
              
              {/* Scanning line */}
              <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-primary animate-pulse"></div>
            </div>
            
            <p className="text-white text-center mt-6 text-sm">
              Position QR code within the frame
            </p>
          </div>
        </div>

        {/* Bottom actions */}
        <div className="p-6">
          <Button
            onClick={onSwitchToManual}
            className="w-full bg-white/20 text-white rounded-lg backdrop-blur-sm hover:bg-white/30"
            data-testid="button-switch-manual"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Enter Lot Number Manually
          </Button>
        </div>
      </div>
    </div>
  );
}
