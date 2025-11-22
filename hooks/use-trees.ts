import { useState, useEffect, useCallback } from "react";
import { Tree, TreeNode } from "@/types/tree";
import { TreeService } from "@/services/tree.service";

export function useTrees() {
  const [trees, setTrees] = useState<Tree[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTrees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await TreeService.getTrees();
      setTrees(data);
    } catch (err) {
      setError("Failed to load trees. Make sure the backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTree = useCallback(
    async (name: string, structure: TreeNode) => {
      try {
        const newTree = await TreeService.createTree({ name, structure });
        setTrees((prev) => [...prev, newTree]);
        return newTree;
      } catch (err) {
        console.error("Failed to create tree:", err);
        throw err;
      }
    },
    [],
  );

  const updateTree = useCallback(
    async (treeId: number, structure: TreeNode) => {
      try {
        const updatedTree = await TreeService.updateTree(treeId, { structure });
        setTrees((prev) =>
          prev.map((t) => (t.id === treeId ? updatedTree : t)),
        );
        return updatedTree;
      } catch (err) {
        console.error("Failed to update tree:", err);
        throw err;
      }
    },
    [],
  );

  const deleteTree = useCallback(async (treeId: number) => {
    try {
      await TreeService.deleteTree(treeId);
      setTrees((prev) => prev.filter((t) => t.id !== treeId));
    } catch (err) {
      console.error("Failed to delete tree:", err);
      throw err;
    }
  }, []);

  useEffect(() => {
    loadTrees();
  }, [loadTrees]);

  return {
    trees,
    loading,
    error,
    loadTrees,
    createTree,
    updateTree,
    deleteTree,
  };
}
