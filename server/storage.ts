import { type Product, type InsertProduct, type SupplyChainStage, type InsertSupplyChainStage, type SearchHistory, type InsertSearchHistory, type TraceabilityData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<any | undefined>;
  getUserByUsername(username: string): Promise<any | undefined>;
  createUser(user: any): Promise<any>;
  
  // Product traceability methods
  getProductByLotNumber(lotNumber: string): Promise<Product | undefined>;
  getSupplyChainStages(productId: string): Promise<SupplyChainStage[]>;
  getTraceabilityData(lotNumber: string): Promise<TraceabilityData | undefined>;
  addSearchHistory(search: InsertSearchHistory): Promise<SearchHistory>;
  getSearchHistory(): Promise<SearchHistory[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, any>;
  private products: Map<string, Product>;
  private supplyChainStages: Map<string, SupplyChainStage[]>;
  private searchHistoryEntries: SearchHistory[];

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.supplyChainStages = new Map();
    this.searchHistoryEntries = [];
    
    // Initialize with sample traceability data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample products
    const avocadoProduct: Product = {
      id: "1",
      lotNumber: "AV12345",
      name: "Organic Avocados",
      variety: "Hass Variety",
      origin: "Green Valley Farm",
      originLocation: "Agadir, Morocco",
      certification: "Certified Organic • Fair Trade",
      imageUrl: "https://images.unsplash.com/photo-1549476464-37392f717541?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      createdAt: new Date(),
    };

    const orangeProduct: Product = {
      id: "2",
      lotNumber: "OR67890",
      name: "Valencia Oranges",
      variety: "Valencia",
      origin: "Sunshine Orchards",
      originLocation: "Valencia, Spain",
      certification: "EU Organic • GlobalGAP",
      imageUrl: "https://images.unsplash.com/photo-1557844352-761f2565b576?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      createdAt: new Date(),
    };

    const bananaProduct: Product = {
      id: "3",
      lotNumber: "BN24680",
      name: "Organic Bananas",
      variety: "Cavendish",
      origin: "Tropical Farms",
      originLocation: "Guayaquil, Ecuador",
      certification: "Rainforest Alliance • Fair Trade",
      imageUrl: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      createdAt: new Date(),
    };

    this.products.set("AV12345", avocadoProduct);
    this.products.set("OR67890", orangeProduct);
    this.products.set("BN24680", bananaProduct);

    // Sample supply chain stages for avocados
    const avocadoStages: SupplyChainStage[] = [
      {
        id: "1",
        productId: "1",
        stage: "Harvested",
        date: "May 12, 2025",
        location: "Green Valley Farm, Morocco",
        description: "Fresh avocados harvested at optimal ripeness",
        imageUrl: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "1",
      },
      {
        id: "2",
        productId: "1",
        stage: "Processed & Packaged",
        date: "May 14, 2025",
        location: "Processing Center, Morocco",
        description: "Quality sorted, washed, and packaged for distribution",
        imageUrl: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "2",
      },
      {
        id: "3",
        productId: "1",
        stage: "Shipped",
        date: "May 18, 2025",
        location: "Port of Casablanca",
        description: "Loaded onto refrigerated transport truck",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "3",
      },
      {
        id: "4",
        productId: "1",
        stage: "Distribution Center",
        date: "May 21, 2025",
        location: "Regional Distribution Hub",
        description: "Stored in temperature-controlled warehouse",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "4",
      },
      {
        id: "5",
        productId: "1",
        stage: "Delivered",
        date: "May 25, 2025",
        location: "Retail Location",
        description: "Ready for purchase at retail location",
        imageUrl: "",
        completed: "true",
        order: "5",
      },
    ];

    this.supplyChainStages.set("1", avocadoStages);

    // Sample supply chain stages for oranges
    const orangeStages: SupplyChainStage[] = [
      {
        id: "6",
        productId: "2",
        stage: "Harvested",
        date: "April 15, 2025",
        location: "Sunshine Orchards, Spain",
        description: "Premium Valencia oranges hand-picked at peak ripeness",
        imageUrl: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "1",
      },
      {
        id: "7",
        productId: "2",
        stage: "Processed & Packaged",
        date: "April 16, 2025",
        location: "Valencia Processing Plant",
        description: "Washed, sorted by size, and packaged for export",
        imageUrl: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "2",
      },
      {
        id: "8",
        productId: "2",
        stage: "Shipped",
        date: "April 20, 2025",
        location: "Port of Valencia",
        description: "Exported via refrigerated container ship",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "3",
      },
      {
        id: "9",
        productId: "2",
        stage: "Distribution Center",
        date: "April 25, 2025",
        location: "Import Distribution Center",
        description: "Cleared customs and stored in climate-controlled facility",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "4",
      },
      {
        id: "10",
        productId: "2",
        stage: "Delivered",
        date: "April 28, 2025",
        location: "Retail Network",
        description: "Distributed to retail partners nationwide",
        imageUrl: "",
        completed: "true",
        order: "5",
      },
    ];

    this.supplyChainStages.set("2", orangeStages);

    // Sample supply chain stages for bananas
    const bananaStages: SupplyChainStage[] = [
      {
        id: "11",
        productId: "3",
        stage: "Harvested",
        date: "March 10, 2025",
        location: "Tropical Farms, Ecuador",
        description: "Sustainably grown bananas harvested by certified farmers",
        imageUrl: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "1",
      },
      {
        id: "12",
        productId: "3",
        stage: "Processed & Packaged",
        date: "March 12, 2025",
        location: "Guayaquil Processing Center",
        description: "Washed, ripeness-checked, and packed in protective materials",
        imageUrl: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "2",
      },
      {
        id: "13",
        productId: "3",
        stage: "Shipped",
        date: "March 15, 2025",
        location: "Port of Guayaquil",
        description: "Transported in specialized refrigerated containers",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "3",
      },
      {
        id: "14",
        productId: "3",
        stage: "Distribution Center",
        date: "March 22, 2025",
        location: "Regional Ripening Center",
        description: "Controlled ripening process in ethylene chambers",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        completed: "true",
        order: "4",
      },
      {
        id: "15",
        productId: "3",
        stage: "Delivered",
        date: "March 25, 2025",
        location: "Grocery Stores",
        description: "Perfect ripeness achieved, ready for consumers",
        imageUrl: "",
        completed: "true",
        order: "5",
      },
    ];

    this.supplyChainStages.set("3", bananaStages);

    // Initialize search history
    this.searchHistoryEntries = [
      {
        id: "h1",
        lotNumber: "AV12345",
        productName: "Organic Avocados",
        origin: "Green Valley Farm, Morocco",
        searchDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        id: "h2",
        lotNumber: "OR67890",
        productName: "Valencia Oranges",
        origin: "Sunshine Orchards, Spain",
        searchDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      },
    ];
  }

  async getUser(id: string): Promise<any | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<any | undefined> {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }

  async createUser(insertUser: any): Promise<any> {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProductByLotNumber(lotNumber: string): Promise<Product | undefined> {
    return this.products.get(lotNumber);
  }

  async getSupplyChainStages(productId: string): Promise<SupplyChainStage[]> {
    return this.supplyChainStages.get(productId) || [];
  }

  async getTraceabilityData(lotNumber: string): Promise<TraceabilityData | undefined> {
    const product = await this.getProductByLotNumber(lotNumber);
    if (!product) return undefined;
    
    const stages = await this.getSupplyChainStages(product.id);
    return { product, stages };
  }

  async addSearchHistory(search: InsertSearchHistory): Promise<SearchHistory> {
    const id = randomUUID();
    const historyEntry: SearchHistory = {
      ...search,
      id,
      searchDate: new Date(),
    };
    
    // Remove existing entry for same lot number if exists
    this.searchHistoryEntries = this.searchHistoryEntries.filter(
      entry => entry.lotNumber !== search.lotNumber
    );
    
    // Add new entry at the beginning
    this.searchHistoryEntries.unshift(historyEntry);
    
    // Keep only last 10 entries
    this.searchHistoryEntries = this.searchHistoryEntries.slice(0, 10);
    
    return historyEntry;
  }

  async getSearchHistory(): Promise<SearchHistory[]> {
    return [...this.searchHistoryEntries];
  }
}

export const storage = new MemStorage();
