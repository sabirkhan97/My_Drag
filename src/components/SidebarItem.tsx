import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

type Item = {
  id: string;
  name: string;
  date: string;
};

export default function SidebarItem({ id, name, date }: Item) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    padding: "8px",
    background: "#f0f0f0",
    marginBottom: "8px",
    borderRadius: "6px",
    cursor: "grab",
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <strong>{name}</strong>
      <div style={{ fontSize: "small", color: "black" }}>{date}</div>
    </div>
  );
}
