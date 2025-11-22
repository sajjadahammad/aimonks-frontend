"use client";

import { useState } from "react";
import { TreeNode as TreeNodeType } from "@/types/tree";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronRight, ChevronDown, Plus, Loader2 } from "lucide-react";
import { DeleteDialog } from "@/components/delete-dialog";

interface TreeNodeProps {
  node: TreeNodeType;
  onUpdate: (node: TreeNodeType) => void;
  onDelete?: () => void;
  depth?: number;
}

export function TreeNode({
  node,
  onUpdate,
  onDelete,
  depth = 0,
}: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingData, setIsEditingData] = useState(false);
  const [editedName, setEditedName] = useState(node.name);
  const [editedData, setEditedData] = useState(node.data || "");
  const [isAddingChild, setIsAddingChild] = useState(false);

  const hasChildren = node.children && node.children.length > 0;

  const handleNameSave = () => {
    if (editedName.trim()) {
      onUpdate({ ...node, name: editedName.trim() });
      setIsEditingName(false);
    }
  };

  const handleDataSave = () => {
    onUpdate({ ...node, data: editedData });
    setIsEditingData(false);
  };

  const handleAddChild = async () => {
    setIsAddingChild(true);
    try {
      const newChild: TreeNodeType = {
        name: "New Child",
        data: "Data",
      };

      const updatedNode = {
        ...node,
        children: [...(node.children || []), newChild],
        data: undefined,
      };

      onUpdate(updatedNode);
      
      // Small delay to show loading state
      await new Promise((resolve) => setTimeout(resolve, 300));
    } finally {
      setIsAddingChild(false);
    }
  };

  const handleChildUpdate = (index: number, updatedChild: TreeNodeType) => {
    if (!node.children) return;

    const newChildren = [...node.children];
    newChildren[index] = updatedChild;

    onUpdate({ ...node, children: newChildren });
  };

  const handleChildDelete = (index: number) => {
    if (!node.children) return;

    const newChildren = node.children.filter((_, i) => i !== index);

    if (newChildren.length === 0) {
      // Convert back to leaf node
      onUpdate({ ...node, children: undefined, data: "" });
    } else {
      onUpdate({ ...node, children: newChildren });
    }
  };

  // Generate background color based on depth
  const getBackgroundColor = (depth: number) => {
    const colors = [
      "bg-blue-50/50",
      "bg-green-50/50",
      "bg-purple-50/50",
      "bg-orange-50/50",
      "bg-pink-50/50",
      "bg-cyan-50/50",
    ];
    return colors[depth % colors.length];
  };

  return (
    <div className="ml-4 border-l-2 border-neutral-200 pl-4 font-mono animate-in fade-in slide-in-from-left-2 duration-300">
      <div
        className={`flex items-center gap-2 py-2 px-3 rounded-md ${getBackgroundColor(depth)} hover:shadow-sm transition-all`}
      >
        {hasChildren && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 transition-transform duration-200"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        )}
        
        {!hasChildren && <div className="w-6" />}

        {isEditingName ? (
          <Input
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onBlur={handleNameSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleNameSave();
              if (e.key === "Escape") {
                setEditedName(node.name);
                setIsEditingName(false);
              }
            }}
            className="h-7 w-40 font-mono animate-in fade-in zoom-in-95 duration-200"
            autoFocus
          />
        ) : (
          <span
            className="font-semibold cursor-pointer hover:text-neutral-600 transition-colors"
            onClick={() => setIsEditingName(true)}
          >
            {node.name}
          </span>
        )}

        {!hasChildren && (
          <>
            <span className="text-neutral-400">:</span>
            {isEditingData ? (
              <Input
                value={editedData}
                onChange={(e) => setEditedData(e.target.value)}
                onBlur={handleDataSave}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleDataSave();
                  if (e.key === "Escape") {
                    setEditedData(node.data || "");
                    setIsEditingData(false);
                  }
                }}
                className="h-7 flex-1 font-mono animate-in fade-in zoom-in-95 duration-200"
                autoFocus
              />
            ) : (
              <span
                className="text-neutral-600 cursor-pointer hover:text-neutral-800 transition-colors"
                onClick={() => setIsEditingData(true)}
              >
                {node.data || "No data"}
              </span>
            )}
          </>
        )}

        <div className="ml-auto flex gap-1">
          <Button
            variant="outline"
            size="sm"
            className="h-7 font-sans transition-all hover:scale-105"
            onClick={handleAddChild}
            disabled={isAddingChild}
          >
            {isAddingChild ? (
              <>
                <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <Plus className="h-3 w-3 mr-1" />
                Add Child
              </>
            )}
          </Button>
          {onDelete && (
            <DeleteDialog
              title="Delete Node"
              description={`Are you sure you want to delete "${node.name}"? This will also delete all its children.`}
              onConfirm={onDelete}
              triggerVariant="ghost"
              triggerSize="sm"
              triggerClassName="h-7 font-sans text-red-600 hover:text-red-700 hover:bg-red-50"
            />
          )}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div className="mt-1 animate-in fade-in slide-in-from-top-2 duration-300">
          {node.children!.map((child, index) => (
            <TreeNode
              key={index}
              node={child}
              onUpdate={(updatedChild) => handleChildUpdate(index, updatedChild)}
              onDelete={() => handleChildDelete(index)}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
