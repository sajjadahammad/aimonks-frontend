import { Tree, TreeCreate } from "@/types/tree";

// Remove trailing slash from API URL to prevent double slashes
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

export class TreeService {
  static async getTrees(): Promise<Tree[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/trees`, {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Failed to fetch trees");
      return response.json();
    } catch (error) {
      console.error("Error fetching trees:", error);
      throw error;
    }
  }

  static async createTree(tree: TreeCreate): Promise<Tree> {
    try {
      const response = await fetch(`${API_BASE_URL}/trees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tree),
      });
      if (!response.ok) throw new Error("Failed to create tree");
      return response.json();
    } catch (error) {
      console.error("Error creating tree:", error);
      throw error;
    }
  }

  static async updateTree(
    id: number,
    tree: Partial<TreeCreate>,
  ): Promise<Tree> {
    try {
      const response = await fetch(`${API_BASE_URL}/trees/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tree),
      });
      if (!response.ok) throw new Error("Failed to update tree");
      return response.json();
    } catch (error) {
      console.error("Error updating tree:", error);
      throw error;
    }
  }

  static async deleteTree(id: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/trees/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete tree");
    } catch (error) {
      console.error("Error deleting tree:", error);
      throw error;
    }
  }
}
