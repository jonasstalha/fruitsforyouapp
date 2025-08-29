import { SearchHistory } from "@shared/schema";

export interface LocalSearchHistory {
  lotNumber: string;
  productName: string;
  origin: string;
  searchDate: string;
}

export class LocalStorageManager {
  private readonly SEARCH_HISTORY_KEY = "fruits-search-history";
  private readonly MAX_HISTORY_ITEMS = 10;

  getSearchHistory(): LocalSearchHistory[] {
    try {
      const stored = localStorage.getItem(this.SEARCH_HISTORY_KEY);
      if (!stored) return [];
      
      return JSON.parse(stored);
    } catch (error) {
      console.error("Failed to load search history:", error);
      return [];
    }
  }

  addSearchHistory(item: Omit<LocalSearchHistory, 'searchDate'>): void {
    try {
      const history = this.getSearchHistory();
      
      // Remove existing entry for the same lot number
      const filtered = history.filter(h => h.lotNumber !== item.lotNumber);
      
      // Add new entry at the beginning
      const newEntry: LocalSearchHistory = {
        ...item,
        searchDate: new Date().toISOString(),
      };
      
      const updated = [newEntry, ...filtered].slice(0, this.MAX_HISTORY_ITEMS);
      
      localStorage.setItem(this.SEARCH_HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save search history:", error);
    }
  }

  clearSearchHistory(): void {
    try {
      localStorage.removeItem(this.SEARCH_HISTORY_KEY);
    } catch (error) {
      console.error("Failed to clear search history:", error);
    }
  }

  formatDate(dateString: string): string {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - date.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "1 day ago";
      if (diffDays < 7) return `${diffDays} days ago`;
      if (diffDays < 14) return "1 week ago";
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
      
      return date.toLocaleDateString();
    } catch (error) {
      return "Unknown";
    }
  }
}

export const localStorageManager = new LocalStorageManager();
