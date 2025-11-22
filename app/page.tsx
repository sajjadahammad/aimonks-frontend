"use client";

import { TreeNode } from "@/components/tree-node";
import { CreateTreeDialog } from "@/components/create-tree-dialog";
import { ExportDialog } from "@/components/export-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { DeleteDialog } from "@/components/delete-dialog";
import { useTrees } from "@/hooks/use-trees";

export default function Home() {
  const { trees, loading, error, createTree, updateTree, deleteTree } =
    useTrees();



  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-neutral-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">
              Nested Tags Tree
            </h1>
            <p className="mt-1 text-neutral-600">
              Manage hierarchical tag structures
            </p>
          </div>
          <CreateTreeDialog onCreateTree={createTree} />
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 text-red-800">
            {error}
          </div>
        )}

        {trees.length === 0 ? (
          <Card className="border-2 border-dashed">
            <CardContent className="p-12 text-center">
              <p className="text-neutral-600">
                No trees yet. Create your first tree to get started.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {trees.map((tree) => (
              <Card
                key={tree.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{tree.name}</CardTitle>
                    <div className="flex gap-2">
                      <ExportDialog
                        tree={tree}
                        onSave={async () => {
                          await updateTree(tree.id, tree.structure);
                        }}
                      />
                      <DeleteDialog
                        title="Delete Tree"
                        description={`Are you sure you want to delete "${tree.name}"? This action cannot be undone.`}
                        onConfirm={() => deleteTree(tree.id)}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <TreeNode
                    node={tree.structure}
                    onUpdate={(updatedStructure) =>
                      updateTree(tree.id, updatedStructure)
                    }
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
