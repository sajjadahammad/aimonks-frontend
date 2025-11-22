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
import { Download, Copy, Check } from "lucide-react";
import { Tree } from "@/types/tree";

interface ExportDialogProps {
  tree: Tree;
  onSave?: () => Promise<void>;
}

export function ExportDialog({ tree, onSave }: ExportDialogProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  const jsonString = JSON.stringify(tree, null, 2);

  const handleOpen = async (isOpen: boolean) => {
    if (isOpen && onSave) {
      setSaving(true);
      try {
        await onSave();
      } catch (error) {
        console.error("Failed to save tree:", error);
      } finally {
        setSaving(false);
      }
    }
    setOpen(isOpen);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tree.name.replace(/\s+/g, "-").toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" disabled={saving} className="cursor-pointer">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Export Tree: {tree.name}</DialogTitle>
          <DialogDescription>
            {onSave
              ? "Tree saved to database. Preview and download as JSON."
              : "Preview and download your tree structure as JSON"}
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-auto rounded-md bg-neutral-950 p-4">
          <pre className="text-sm text-neutral-50 font-mono">
            {jsonString}
          </pre>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy to Clipboard
              </>
            )}
          </Button>
          <Button onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Download File
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
