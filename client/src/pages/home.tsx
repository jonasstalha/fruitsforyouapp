import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "@/components/theme-provider";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { localStorageManager } from "@/lib/storage";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [, navigate] = useLocation();

  const { data: searchHistory = [] } = useQuery({
    queryKey: ["/api/history"],
    staleTime: 0, // Always refresh
  });

  // Get local search history for display
  const localHistory = localStorageManager.getSearchHistory().slice(0, 3);

  const handleScanQR = () => {
    navigate("/scanner");
  };

  const handleManualEntry = () => {
    navigate("/manual-entry");
  };

  const handleViewHistory = () => {
    navigate("/history");
  };

  const handleSelectRecentSearch = (lotNumber: string) => {
    navigate(`/results/${lotNumber}`);
  };

  return (
    <div className="mobile-container">
      <div className="p-6 pt-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Fruits for You</h1>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="w-10 h-10"
            data-testid="button-toggle-theme"
          >
            {theme === "dark" ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </Button>
        </div>

        {/* Welcome Message */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-2">Track Your Product</h2>
            <p className="text-muted-foreground">Scan a QR code or enter a lot number to trace your product's journey from farm to table.</p>
          </CardContent>
        </Card>

        {/* Main Actions */}
        <div className="space-y-4 mb-8">
          {/* QR Scan Button */}
          <Button
            onClick={handleScanQR}
            className="w-full bg-primary text-primary-foreground h-auto p-6 flex items-center gap-4 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            data-testid="button-scan-qr"
          >
            <div className="w-12 h-12 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm2 2V5h1v1H5zM3 13a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3zm2 2v-1h1v1H5zM13 3a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 001-1V4a1 1 0 00-1-1h-3zm1 2v1h1V5h-1z" clipRule="evenodd" />
                <path d="M11 4a1 1 0 10-2 0v1a1 1 0 002 0V4zM10 7a1 1 0 011 1v1h2a1 1 0 110 2h-3a1 1 0 01-1-1V8a1 1 0 01-1-1 1 1 0 011-1zM16 10a1 1 0 100-2 1 1 0 000 2zM9 13a1 1 0 011-1h1a1 1 0 110 2v2a1 1 0 11-2 0v-3zM7 15a1 1 0 100-2 1 1 0 000 2zM13 13a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zM17 14a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1z" />
              </svg>
            </div>
            <div className="text-left flex-1">
              <h3 className="text-lg font-semibold">Scan QR Code</h3>
              <p className="text-primary-foreground/80 text-sm">Point camera at product QR code</p>
            </div>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>

          {/* Manual Entry Button */}
          <Button
            onClick={handleManualEntry}
            className="w-full bg-secondary text-secondary-foreground h-auto p-6 flex items-center gap-4 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            data-testid="button-manual-entry"
          >
            <div className="w-12 h-12 bg-secondary-foreground/20 rounded-lg flex items-center justify-center">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div className="text-left flex-1">
              <h3 className="text-lg font-semibold">Enter Lot Number</h3>
              <p className="text-secondary-foreground/80 text-sm">Type lot number manually</p>
            </div>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>

        {/* Recent Searches */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-card-foreground">Recent Searches</h3>
              <Button 
                variant="link" 
                onClick={handleViewHistory}
                className="text-primary text-sm font-medium p-0 h-auto"
                data-testid="button-view-history"
              >
                View All
              </Button>
            </div>
            
            {localHistory.length > 0 ? (
              <div className="space-y-3">
                {localHistory.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectRecentSearch(search.lotNumber)}
                    className="flex items-center gap-3 p-3 bg-muted rounded-lg w-full text-left hover:bg-accent transition-colors"
                    data-testid={`button-recent-search-${index}`}
                  >
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-foreground">{search.lotNumber}</p>
                      <p className="text-xs text-muted-foreground">{search.productName}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {localStorageManager.formatDate(search.searchDate)}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-foreground mb-2">No Recent Searches</h4>
                <p className="text-muted-foreground text-sm">Start scanning products to see your search history here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
