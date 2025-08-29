export interface CameraPermissionResult {
  granted: boolean;
  error?: string;
}

export interface QRScanResult {
  data: string;
  success: boolean;
  error?: string;
}

export class CameraManager {
  private stream: MediaStream | null = null;
  private videoElement: HTMLVideoElement | null = null;
  
  async requestPermission(): Promise<CameraPermissionResult> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: "environment" // Use back camera on mobile
        } 
      });
      
      // Stop the stream immediately after permission check
      stream.getTracks().forEach(track => track.stop());
      
      return { granted: true };
    } catch (error) {
      console.error("Camera permission denied:", error);
      return { 
        granted: false, 
        error: error instanceof Error ? error.message : "Camera access denied" 
      };
    }
  }

  async startCamera(videoElement: HTMLVideoElement): Promise<boolean> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: "environment",
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        } 
      });
      
      this.videoElement = videoElement;
      videoElement.srcObject = this.stream;
      videoElement.play();
      
      return true;
    } catch (error) {
      console.error("Failed to start camera:", error);
      return false;
    }
  }

  stopCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    
    if (this.videoElement) {
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }
  }

  async captureFrame(): Promise<string | null> {
    if (!this.videoElement) return null;
    
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return null;
    
    canvas.width = this.videoElement.videoWidth;
    canvas.height = this.videoElement.videoHeight;
    
    context.drawImage(this.videoElement, 0, 0);
    return canvas.toDataURL('image/jpeg');
  }

  toggleFlash(): Promise<void> {
    return new Promise((resolve) => {
      if (this.stream) {
        const videoTrack = this.stream.getVideoTracks()[0];
        const capabilities = videoTrack.getCapabilities();
        
        if ('torch' in capabilities) {
          const constraints = videoTrack.getConstraints();
          const currentTorch = constraints.advanced?.[0]?.torch || false;
          
          videoTrack.applyConstraints({
            advanced: [{ torch: !currentTorch }]
          }).then(() => resolve()).catch(() => resolve());
        } else {
          resolve();
        }
      } else {
        resolve();
      }
    });
  }
}

export const cameraManager = new CameraManager();
