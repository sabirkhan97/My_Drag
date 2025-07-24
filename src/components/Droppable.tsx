import { useDroppable } from "@dnd-kit/core";
import type { ReactNode } from "react";

export default function DropZone({ children }: { children: ReactNode }) {
  const { isOver, setNodeRef } = useDroppable({ id: "dropzone" });

  const style: React.CSSProperties = {
    width: "70vw",
    height: "100vh",
    border: "2px dashed #888",
    background: isOver ? "#e0ffe0" : "#fafafa",
    padding: "16px",
    overflowY: "auto",
  };

  return (
    <div ref={setNodeRef} style={style}>
      {children}
    </div>
  );
}
