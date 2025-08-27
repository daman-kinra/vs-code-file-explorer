import React, { useState } from "react";
import type { Node } from "../../types/types";
import {
  FaAngleRight,
  FaFileLines,
  FaRegFolderClosed,
  FaRegFolderOpen,
} from "react-icons/fa6";
import clsx from "clsx";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDeleteOutline, MdEdit } from "react-icons/md";

type Data = Array<Node>;

type Props = {
  data: Data;
  setData: React.Dispatch<React.SetStateAction<Data>>;
};

const getFileIcon = (node: Node): React.ReactNode => {
  return <FaFileLines />;
};
const getFolderIcon = (node: Node): React.ReactNode => {
  if (!node?.isExpanded) return <FaRegFolderClosed />;
  return <FaRegFolderOpen />;
};
const getIcon = (node: Node): React.ReactNode => {
  if (node.type === "file") return getFileIcon(node);
  return getFolderIcon(node);
};

const FileExplorer: React.FC<Props> = ({ data, setData }) => {
  const [newNodeName, setNewNodeName] = useState<string>("");
  const replaceNode = (nodes: Node[], updated: Node): Node[] => {
    return nodes.map((n) => {
      if (n.id === updated.id) {
        return { ...n, ...updated };
      }
      if (n.children?.length) {
        return { ...n, children: replaceNode(n.children, updated) };
      }
      return n;
    });
  };

  const updateData = (node: Node) => {
    setData((prev) => replaceNode(prev, node));
  };

  const pruneEmptyNodes = (nodes: Data): Data => {
    if (!Array.isArray(nodes)) return [];
    return nodes
      .filter((n) => !n.isEmptyNode)
      .map((n) => ({
        ...n,
        children: n.children ? pruneEmptyNodes(n.children) : undefined,
      }));
  };

  const createNewNode = (node: Node) => {
    if (!newNodeName?.trim()) {
      setData((prev) => pruneEmptyNodes(prev));
      return;
    }
    const type = newNodeName?.trim().split(".")?.length > 1 ? "file" : "folder";
    const updatedNode: Node = {
      ...node,
      type,
      name: newNodeName?.trim(),
      isEmptyNode: undefined,
    };
    updateData(updatedNode);
    setNewNodeName("");
  };

  const handleNewNodeInputBlur = (node: Node) => {
    createNewNode(node);
  };

  const handleNewNodeInputKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
    node: Node
  ) => {
    if (event?.key === "Enter") {
      createNewNode(node);
    }
  };

  const renameNode = (node: Node) => {
    if (!newNodeName?.trim()) {
      const renameFalseNode: Node = { ...node, isRename: false };
      updateData(renameFalseNode);
      return;
    }

    const updatedNode: Node = {
      ...node,
      isRename: false,
      name: newNodeName?.trim(),
    };
    updateData(updatedNode);
    setNewNodeName("");
  };
  const handleRenameNodeInputBlur = (node: Node) => {
    renameNode(node);
  };

  const handleRenameNodeInputKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
    node: Node
  ) => {
    if (event?.key === "Enter") {
      renameNode(node);
    }
  };

  const addEmptyNode = (
    event: React.MouseEvent<SVGElement, MouseEvent>,
    node: Node
  ) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    const updatedNode: Node = {
      ...node,
      isExpanded: true,
      children: node.children?.length
        ? [{ isEmptyNode: true, id: String(Math.random()) }, ...node?.children]
        : [{ isEmptyNode: true, id: String(Math.random()) }],
    };
    updateData(updatedNode);
  };

  const deleteNode = (nodes: Data, node: Node): Data => {
    const d = nodes
      .filter((n) => {
        return n.id !== node.id;
      })
      .map((n) => ({
        ...n,
        children: n.children ? deleteNode(n.children, node) : undefined,
      }));
    return d;
  };

  const handleDeleteNode = (
    event: React.MouseEvent<SVGElement, MouseEvent>,
    node: Node
  ) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    setData((prev) => deleteNode(prev, node));
  };
  const toggleFolder = (node: Node) => {
    if (node?.type === "file") return;
    const updatedNode: Node = { ...node, isExpanded: !node?.isExpanded };
    updateData(updatedNode);
  };
  const handleRename = (
    event: React.MouseEvent<SVGElement, MouseEvent>,
    node: Node
  ) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    setNewNodeName(node?.name || "");
    const updatedNode: Node = { ...node, isRename: true };
    updateData(updatedNode);
  };
  const renderNodes = (nodes: Data): React.ReactNode => {
    const d = (
      <div>
        {nodes?.map((node) => {
          if (node?.isEmptyNode)
            return (
              <div className="ml-4" key={node.id}>
                <input
                  className="border border-solid border-black rounded-md outline-0 px-2 py-2 text-sm"
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  onKeyDown={(e) => handleNewNodeInputKeyDown(e, node)}
                  autoFocus
                  onBlur={() => handleNewNodeInputBlur(node)}
                />
              </div>
            );
          return (
            <div className="ml-4" key={node.id}>
              {node?.isRename ? (
                <input
                  className="border border-solid border-black rounded-md outline-0 px-2 py-2 text-sm"
                  value={newNodeName}
                  onChange={(e) => setNewNodeName(e.target.value)}
                  onKeyDown={(e) => handleRenameNodeInputKeyDown(e, node)}
                  autoFocus
                  onBlur={() => handleRenameNodeInputBlur(node)}
                />
              ) : (
                <>
                  <div
                    className="flex items-center gap-2 cursor-pointer group"
                    onClick={() => toggleFolder(node)}
                  >
                    {node?.type === "folder" && (
                      <>
                        <FaAngleRight
                          className={clsx("cursor-pointer transition-all", {
                            "rotate-90": node?.isExpanded,
                          })}
                        />
                      </>
                    )}
                    {getIcon(node)}
                    {node?.name}
                    {node?.type === "folder" && (
                      <IoAddCircleOutline
                        className="opacity-0 transition-all group-hover:opacity-100"
                        onClick={(e) => addEmptyNode(e, node)}
                      />
                    )}
                    <MdEdit
                      className="opacity-0 transition-all group-hover:opacity-100"
                      onClick={(e) => handleRename(e, node)}
                    />
                    <MdDeleteOutline
                      className="opacity-0 transition-all group-hover:opacity-100"
                      onClick={(e) => handleDeleteNode(e, node)}
                    />
                  </div>
                </>
              )}
              <div
                className={clsx("block", {
                  hidden: !node?.isExpanded,
                })}
              >
                {node?.children &&
                  node?.children?.length > 0 &&
                  renderNodes(node?.children)}
              </div>
            </div>
          );
        })}
      </div>
    );
    return d;
  };
  return <div>{renderNodes(data)}</div>;
};

export default FileExplorer;
