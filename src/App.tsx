import { useState } from "react";
import FileExplorer from "./components/FileExplorer/FileExplorer";
import type { Node } from "./types/types";

const initialData: Array<Node> = [
  {
    name: "src",
    id: String(Math.random()),
    type: "folder",
    isExpanded: false,
    icon: "",
    children: [
      {
        name: "components",
        id: String(Math.random()),
        icon: "",
        type: "folder",
        isExpanded: false,
        children: [
          {
            name: "Table",
            id: String(Math.random()),
            icon: "",
            type: "folder",
            isExpanded: false,
            children: [
              {
                name: "Table.tsx",
                id: String(Math.random()),
                icon: "",
                type: "file",
              },
            ],
          },
        ],
      },
      {
        name: "App.tsx",
        id: String(Math.random()),
        icon: "",
        type: "file",
      },
    ],
  },
  {
    name: "package.json",
    id: String(Math.random()),
    type: "file",
    icon: "",
  },
];

const App = () => {
  const [data, setData] = useState<Array<Node>>(initialData);
  return (
    <div className="w-full h-dvh bg-amber-50">
      <FileExplorer data={data} setData={setData} />
    </div>
  );
};

export default App;
