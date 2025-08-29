export function LoadingScreen() {
  return (
    <div className="flex items-center justify-center p-6 min-h-screen">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-muted border-t-primary rounded-full animate-spin mx-auto mb-6"></div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Tracing Product</h2>
        <p className="text-muted-foreground mb-8">Fetching supply chain information...</p>
        
        {/* Loading Steps */}
        <div className="space-y-4 max-w-sm">
          <div className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-sm text-card-foreground">Validating lot number</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-card-foreground">Fetching supply chain data</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-muted rounded-lg opacity-50">
            <div className="w-6 h-6 bg-border rounded-full"></div>
            <span className="text-sm text-muted-foreground">Processing timeline</span>
          </div>
        </div>
      </div>
    </div>
  );
}
