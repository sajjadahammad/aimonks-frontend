"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Loader2 } from "lucide-react";
import { TreeNode } from "@/types/tree";

interface CreateTreeDialogProps {
  onCreateTree: (name: string, structure: TreeNode) => Promise<void>;
}

export function CreateTreeDialog({ onCreateTree }: CreateTreeDialogProps) {
  const [open, setOpen] = useState(false);
  const [treeName, setTreeName] = useState("");
  const [rootName, setRootName] = useState("");
  const [rootData, setRootData] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!treeName.trim() || !rootName.trim()) return;

    const structure: TreeNode = {
      name: rootName.trim(),
      data: rootData.trim() || "Root data",
    };

    setIsCreating(true);
    try {
      await onCreateTree(treeName.trim(), structure);
      
      // Reset form
      setTreeName("");
      setRootName("");
      setRootData("");
      setOpen(false);
    } catch (error) {
      console.error("Failed to create tree:", error);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Tree
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Tree</DialogTitle>
          <DialogDescription>
            Create a new tag tree with a root node.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <label htmlFor="tree-name" className="text-sm font-medium">
              Tree Name
            </label>
            <Input
              id="tree-name"
              placeholder="My Tree"
              value={treeName}
              onChange={(e) => setTreeName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="root-name" className="text-sm font-medium">
              Root Tag Name
            </label>
            <Input
              id="root-name"
              placeholder="Root"
              value={rootName}
              onChange={(e) => setRootName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="root-data" className="text-sm font-medium">
              Root Data (optional)
            </label>
            <Input
              id="root-data"
              placeholder="Root data"
              value={rootData}
              onChange={(e) => setRootData(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={isCreating}
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!treeName.trim() || !rootName.trim() || isCreating}
          >
            {isCreating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Create
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
