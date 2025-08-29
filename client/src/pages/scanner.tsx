import { QRScanner } from "@/components/qr-scanner";
import { useLocation } from "wouter";

export default function Scanner() {
  const [, navigate] = useLocation();

  const handleScan = (data: string) => {
    console.log("QR Code scanned:", data);
    navigate(`/results/${data}`);
  };

  const handleClose = () => {
    navigate("/");
  };

  const handleSwitchToManual = () => {
    navigate("/manual-entry");
  };

  return (
    <div className="mobile-container">
      <QRScanner 
        onScan={handleScan}
        onClose={handleClose}
        onSwitchToManual={handleSwitchToManual}
      />
    </div>
  );
}
