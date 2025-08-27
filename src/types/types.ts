export type Node = {
  id: string;
  name?: string;
  type?: "file" | "folder";
  icon?: string | React.ReactNode;
  isExpanded?: boolean;
  isEmptyNode?: boolean;
  isRename?: boolean;
  children?: Array<Node>;
};
