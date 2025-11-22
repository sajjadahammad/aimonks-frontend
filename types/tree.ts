export interface TreeNode {
  name: string;
  children?: TreeNode[];
  data?: string;
}

export interface Tree {
  id: number;
  name: string;
  structure: TreeNode;
}

export interface TreeCreate {
  name: string;
  structure: TreeNode;
}
