import React, { useRef, useState } from "react";
import { DiSqllite } from "react-icons/di";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Editor from "@monaco-editor/react";
import * as monaco from "monaco-editor";

interface ChildProps {
  parentId: string;
  onChildClick: (id: string) => void;
  hanldePutFormValue?: (data: {
    name: string;
    description: string;
    script: string;
    parentId: string;
  }) => void;
}


const Sql: React.FC<ChildProps> = ({ parentId, onChildClick,hanldePutFormValue }) => {
  const [open, setOpen] = useState(false);
  const [nodeName, setNodeName] = useState("");
  const [description, setDescription] = useState("");
  const [nodes, setNodes] = useState<
    { name: string; description: string; script: string }[]
  >([]);

  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  const handleEditorDidMount = (
    editor: monaco.editor.IStandaloneCodeEditor,
    monacoInstance: typeof monaco
  ) => {
    editorRef.current = editor;
  };

  const saveNodeData = () => {
  const script = editorRef.current?.getValue() || "";

  const newNode = {
    name: nodeName,
    description: description,
    script: script,
  };

  setNodes((prev) => [...prev, newNode]);

  // ✅ Call parent handler
  if (hanldePutFormValue) {
    hanldePutFormValue({
      name: nodeName,
      description,
      script,
      parentId,
    });
  }

  // Reset form
  setNodeName("");
  setDescription("");
  setOpen(false);
};


  // Handle double click logic
  const [clickCount, setClickCount] = useState(0);
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setClickCount((prev) => prev + 1);

    setTimeout(() => {
      setClickCount(0);
    }, 300);

    if (clickCount + 1 >= 2) {
      onChildClick(parentId);
      setOpen(true);
      setClickCount(0);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="flex items-center gap-2 px-3 py-2 rounded text-sm font-medium cursor-pointer"
      >
        <DiSqllite size={20} />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="mb-4">Add SQL Node</DialogTitle>

            <label>
              Node Name
              <Input
                type="text"
                className="mt-1 mb-4"
                placeholder="Enter node name"
                value={nodeName}
                onChange={(e) => setNodeName(e.target.value)}
              />
            </label>

            <label>
              Description
              <Textarea
                className="mt-1 mb-4"
                placeholder="Enter node description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>

            <label>
              SQL Script
              <Editor
                height="40vh"
                defaultLanguage="sql"
                defaultValue="-- write your SQL query here"
                onMount={handleEditorDidMount}
              />
            </label>

            <button
              onClick={saveNodeData}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Save Node
            </button>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Sql;
