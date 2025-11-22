import { apiClient } from "@/lib/api";
import { Tree, TreeCreate } from "@/types/tree";

export class TreeService {
  static async getTrees(): Promise<Tree[]> {
    try {
      const response = await apiClient.get<Tree[]>("/trees");
      return response.data;
    } catch (error) {
      console.error("Error fetching trees:", error);
      throw error;
    }
  }

  static async createTree(tree: TreeCreate): Promise<Tree> {
    try {
      const response = await apiClient.post<Tree>("/trees", tree);
      return response.data;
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
      const response = await apiClient.put<Tree>(`/trees/${id}`, tree);
      return response.data;
    } catch (error) {
      console.error("Error updating tree:", error);
      throw error;
    }
  }

  static async deleteTree(id: number): Promise<void> {
    try {
      await apiClient.delete(`/trees/${id}`);
    } catch (error) {
      console.error("Error deleting tree:", error);
      throw error;
    }
  }
}
