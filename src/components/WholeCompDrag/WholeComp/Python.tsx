import React, { useRef, useState } from "react";
import { SiPython } from "react-icons/si";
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


const Python: React.FC<ChildProps> = ({ parentId, onChildClick,hanldePutFormValue }) => {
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


  // Double-click logic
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
        className="flex items-center gap-2 px-3 py-2 rounded font-semibold text-sm focus:outline-none cursor-pointer"
      >
        <SiPython size={20} />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="mb-4">Add Python Node</DialogTitle>

            <label>
              Node name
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
                placeholder="Enter description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </label>

            <label>
              Script
              <Editor
                height="40vh"
                defaultLanguage="python"
                defaultValue="# write your python script"
                onMount={handleEditorDidMount}
              />
            </label>

            <button
              onClick={saveNodeData}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save Node
            </button>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Python;
