import React, { useRef, useState } from "react";
import { DiJavascript } from "react-icons/di";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Editor from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface ChildProps {
  parentId: string;
  onChildClick: (id: string) => void;
  hanldePutFormValue?: (data: {
    name: string;
    description: string;
    script: string;
    parentId: string;
  }) => void;

  onSaveNodeData?: (nodeData: {
    name: string;
    description: string;
    script: string;
    parentId: string;
  }) => void;
  setNodeNameParent?: (name: string) => void;
  setDescriptionParent?: (description: string) => void;
  setScriptParent?: (script: string) => void;
  setNodesFormParent?: React.Dispatch<React.SetStateAction<{ name: string; description: string; script: string }[]>>;
}

const Javascript: React.FC<ChildProps> = ({ parentId, onChildClick, hanldePutFormValue, setNodeNameParent, setDescriptionParent, setScriptParent, setNodesFormParent }) => {
  const [open, setOpen] = useState(false);
  const [nodeName, setNodeName] = useState("");
  const [description, setDescription] = useState("");
  const [nodes, setNodes] = useState<
    { name: string; description: string; script: string }[]
  >([]);

  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  function handleEditorDidMount(
    editor: monaco.editor.IStandaloneCodeEditor,
    monacoInstance: typeof monaco
  ) {
    editorRef.current = editor;
  }

  function saveNodeData() {
    const script = editorRef.current?.getValue() || "";

    const newNode = {
      name: nodeName,
      description: description,
      script: script,
    };

    setNodes((prev) => [...prev, newNode]);
    if (setNodeNameParent) setNodeNameParent(nodeName);
    if (setDescriptionParent) setDescriptionParent(description);
    if (setScriptParent) setScriptParent(script);
    if (setNodesFormParent) setNodesFormParent((prev) => [...prev, newNode]);

    if (hanldePutFormValue) {
      // just queue it up for now
      hanldePutFormValue({
        name: nodeName,
        description,
        script,
        parentId,
      });
    }

    ; // short delay to let flowTree update

    console.log("All nodes:", [...nodes, newNode]);
    setOpen(false);

  }

  const handleDoubleClick = () => {
    onChildClick(parentId);

    setOpen(true);
  };

  return (
    <>
      <button
        onDoubleClick={handleDoubleClick}
        className="flex items-center gap-2 px-3 py-2 rounded font-semibold text-sm focus:outline-none cursor-pointer"
      >
        <DiJavascript size={20} />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>

          {/* <DialogClose asChild>
            <button
              type="button"
              className="absolute right-4 top-4 bg-white  rounded-full p-1 text-gray-500 hover:text-gray-700 cursor-pointer"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </DialogClose> */}



          <DialogHeader>
            <DialogTitle>
              <label>
                Node name
                <Input
                  type="text"
                  placeholder="Enter node name"
                  className="mt-2"
                  value={nodeName}
                  onChange={(e) => setNodeName(e.target.value)}
                />
              </label>

              <label>
                Description
                <Textarea
                  placeholder="Enter node description"
                  className="mt-2"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>

              <label>
                Script
                <Editor
                  height="40vh"
                  defaultLanguage="javascript"
                  defaultValue="// some comment"
                  onMount={handleEditorDidMount}
                />
              </label>

              <button
                onClick={saveNodeData}
                className="mt-4 px-3 py-2 bg-blue-600 text-white rounded"
              >
                Save Node
              </button>
            </DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Javascript;
