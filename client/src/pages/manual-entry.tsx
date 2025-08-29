import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";
import { localStorageManager } from "@/lib/storage";

export default function ManualEntry() {
  const [lotNumber, setLotNumber] = useState("");
  const [, navigate] = useLocation();

  // Get local search history
  const localHistory = localStorageManager.getSearchHistory().slice(0, 5);

  const handleGoBack = () => {
    navigate("/");
  };

  const handleSearch = () => {
    if (!lotNumber.trim()) {
      // Show validation error
      const input = document.querySelector('input[name="lotNumber"]') as HTMLInputElement;
      if (input) {
        input.focus();
        input.classList.add('border-destructive');
        setTimeout(() => input.classList.remove('border-destructive'), 2000);
      }
      return;
    }

    navigate(`/results/${lotNumber.trim()}`);
  };

  const handleFillExample = (value: string) => {
    setLotNumber(value);
    const input = document.querySelector('input[name="lotNumber"]') as HTMLInputElement;
    if (input) input.focus();
  };

  const handleSelectRecentSearch = (value: string) => {
    setLotNumber(value);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="mobile-container">
      <div className="p-6 pt-16">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={handleGoBack}
            className="w-10 h-10 mr-4"
            data-testid="button-go-back"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Enter Lot Number</h1>
        </div>

        {/* Form */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-card-foreground mb-4">Product Lot Number</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="lotNumber" className="text-sm font-medium text-muted-foreground">
                    Lot Number
                  </Label>
                  <Input
                    id="lotNumber"
                    name="lotNumber"
                    type="text"
                    placeholder="e.g., AV12345, OR67890"
                    value={lotNumber}
                    onChange={(e) => setLotNumber(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="mt-2"
                    data-testid="input-lot-number"
                  />
                </div>
                
                <Button 
                  onClick={handleSearch}
                  className="w-full bg-primary text-primary-foreground h-12 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  data-testid="button-search"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search Product
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Examples */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">Try These Examples</h3>
              
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={() => handleFillExample("AV12345")}
                  className="text-left p-4 bg-muted rounded-lg hover:bg-accent transition-colors"
                  data-testid="button-example-av12345"
                >
                  <p className="font-medium text-sm">AV12345</p>
                  <p className="text-xs text-muted-foreground">Organic Avocados from Morocco</p>
                </button>
                
                <button 
                  onClick={() => handleFillExample("OR67890")}
                  className="text-left p-4 bg-muted rounded-lg hover:bg-accent transition-colors"
                  data-testid="button-example-or67890"
                >
                  <p className="font-medium text-sm">OR67890</p>
                  <p className="text-xs text-muted-foreground">Valencia Oranges from Spain</p>
                </button>
                
                <button 
                  onClick={() => handleFillExample("BN24680")}
                  className="text-left p-4 bg-muted rounded-lg hover:bg-accent transition-colors"
                  data-testid="button-example-bn24680"
                >
                  <p className="font-medium text-sm">BN24680</p>
                  <p className="text-xs text-muted-foreground">Organic Bananas from Ecuador</p>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Searches */}
          {localHistory.length > 0 && (
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">Recent Searches</h3>
                
                <div className="space-y-3">
                  {localHistory.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelectRecentSearch(search.lotNumber)}
                      className="w-full text-left flex items-center gap-3 p-3 bg-muted rounded-lg hover:bg-accent transition-colors"
                      data-testid={`button-recent-${index}`}
                    >
                      <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm text-foreground">{search.lotNumber}</p>
                        <p className="text-xs text-muted-foreground">
                          Searched {localStorageManager.formatDate(search.searchDate)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
