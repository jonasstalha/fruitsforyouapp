import { Button } from "@/components/ui/button";

interface ErrorScreenProps {
  onTryAgain: () => void;
  onGoHome: () => void;
}

export function ErrorScreen({ onTryAgain, onGoHome }: ErrorScreenProps) {
  return (
    <div className="flex items-center justify-center p-6 min-h-screen">
      <div className="text-center max-w-sm">
        <div className="w-20 h-20 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h2>
        <p className="text-muted-foreground mb-8">We couldn't find any traceability information for this lot number. Please check the number and try again.</p>
        
        <div className="space-y-3">
          <Button 
            onClick={onTryAgain}
            className="w-full bg-primary text-primary-foreground"
            data-testid="button-try-again"
          >
            Try Again
          </Button>
          <Button 
            onClick={onGoHome}
            variant="secondary"
            className="w-full"
            data-testid="button-go-home"
          >
            Back to Home
          </Button>
        </div>
        
        <div className="mt-8 p-4 bg-card rounded-lg border border-border text-left">
          <h4 className="font-semibold text-card-foreground mb-2">Need Help?</h4>
          <p className="text-sm text-muted-foreground">Make sure the lot number is correct or try scanning the QR code directly from the product packaging.</p>
        </div>
      </div>
    </div>
  );
}
