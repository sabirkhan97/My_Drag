import React, { useState, useRef } from "react";
import {
  DndContext,
  useSensor,
  useSensors,
  PointerSensor,
  DragOverlay,
  closestCenter,

} from "@dnd-kit/core";


import type {
  DragEndEvent,
  DragStartEvent,
  DragOverEvent,
} from "@dnd-kit/core";


import {
  SortableContext,
  useSortable,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import Javascript from "./WholeComp/Javascript";
import Python from "./WholeComp/Python";
import Sql from "./WholeComp/Sql";
import { DiJavascript } from "react-icons/di";
import { PythonLogo, SqlLogo } from "./Svg/LanguageSvg";

type SidebarItemType = {
  id: string;
  name: string;
  date: string;
};
const iconMap: Record<string, React.ReactElement> = {
  Javascript: <DiJavascript />,
  Python: <PythonLogo />,
  Sql: <SqlLogo />,
};


type Item = SidebarItemType & {
  uid: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export default function WholeComp() {
  const [items, setItems] = useState<Item[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zIndexCounter, setZIndexCounter] = useState(10);
  const dropZoneRef = useRef<HTMLDivElement>(null);


  const sidebarItems: SidebarItemType[] = [
    { id: "Javascript", name: "Javascript", date: "2025-07-01" },
    { id: "Python", name: "Pyhton", date: "2025-07-02" },
    { id: "Sql", name: "Sql", date: "2025-07-03" },

  ];

  const sensors = useSensors(useSensor(PointerSensor));

  const handleRemove = (uid: string) => {
    setItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  // Drop new item from sidebar
  const handleSidebarDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const def = sidebarItems.find((i) => i.id === id);
    if (!def || !dropZoneRef.current) return;

    const rect = dropZoneRef.current.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    const width = 120;
    const height = 60;

    const maxX = rect.width - width;
    const maxY = rect.height - height;

    x = clamp(x, 0, maxX);
    y = clamp(y, 0, maxY);

    const uid = `${id}-${Date.now()}`;

    setItems((prev) => [
      ...prev,
      {
        uid,
        ...def,
        x,
        y,
        width,
        height,
        zIndex: zIndexCounter,
      },
    ]);
    setZIndexCounter((z) => z + 1);
  };


  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);

    //  clicked item to front by increasing zIndex
    setItems((prev) => {
      const maxZ = Math.max(...prev.map((i) => i.zIndex));
      return prev.map((i) =>
        i.uid === event.active.id
          ? { ...i, zIndex: maxZ + 1 }
          : i
      );
    });
    setZIndexCounter((z) => z + 1);
  };

  // Handle sorting swap
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => i.uid === active.id);
    const newIndex = items.findIndex((i) => i.uid === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    setItems((items) => {
      const newItems = arrayMove(items, oldIndex, newIndex);

      // Swap positions to keep them visually consistent
      const tempX = newItems[oldIndex].x;
      const tempY = newItems[oldIndex].y;
      newItems[oldIndex].x = newItems[newIndex].x;
      newItems[oldIndex].y = newItems[newIndex].y;
      newItems[newIndex].x = tempX;
      newItems[newIndex].y = tempY;

      return newItems;
    });
  };

  // Handle drag end: update position if moved freely
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;

    if (!dropZoneRef.current) return;

    const dropZoneRect = dropZoneRef.current.getBoundingClientRect();

    setItems((prev) =>
      prev.map((i) => {
        if (i.uid !== active.id) return i;

        const newX = i.x + delta.x;
        const newY = i.y + delta.y;

        const maxX = dropZoneRect.width - i.width;
        const maxY = dropZoneRect.height - i.height;

        return {
          ...i,
          x: clamp(newX, 0, maxX),
          y: clamp(newY, 0, maxY),
        };
      })
    );

    setActiveId(null);
  };



  return (
    <div className="flex h-screen select-none">
      {/* Sidebar */}
      <div className="w-1/7 p-4 border-r border-gray-300 overflow-y-auto">
        <h3 className="mb-4 font-bold">Sidebar</h3>
        {sidebarItems.map((item) => (
          <div
            key={item.id}
            draggable
            onDragStart={(e) =>
              e.dataTransfer.setData("text/plain", item.id)
            }
            className="p-2 mb-2 bg-gray-200 rounded cursor-grab"
          >
            <strong>{item.name}</strong>
            <div className="text-xs">{item.date}</div>
          </div>
        ))}
      </div>

      {/* Dropzone */}
      <div
        ref={dropZoneRef}
        onDrop={handleSidebarDrop}
        onDragOver={(e) => e.preventDefault()}
        className="relative w-2/3 bg-gray-50 border-l border-dashed border-gray-400"
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={items.map((i) => i.uid)} strategy={rectSortingStrategy}>
            {items.map((item) => (
              <SortableItem
                key={item.uid}
                item={item}
                // onResize={handleResize}
              />
            ))}
          </SortableContext>

          <DragOverlay>
            {activeId && (
              <ItemPreview
                item={items.find((i) => i.uid === activeId)!}
              />
            )}
          </DragOverlay>

          {items.length === 0 && (
            <p className="text-gray-400 p-4">
              Drag items here from sidebar
            </p>


          )}
        </DndContext>
      </div>
    </div>
  );
}

function SortableItem({
  item,
}: {
  item: Item;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.uid });

  const style: React.CSSProperties = {
    position: "absolute",
    left: item.x + (transform?.x ?? 0),
    top: item.y + (transform?.y ?? 0),
    width: item.width,
    height: item.height,
    cursor: "grab",
    backgroundColor: isDragging ? "#212121" : "#fff",
    borderRadius: 6,
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    userSelect: "none",
    padding: 8,
    zIndex: item.zIndex,
    transition,
  };


  const handleClick = () => {
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={handleClick}
    >
      <div style={{ width: "100%", height: "100%" }}>
        {iconMap[item.id]}
      </div>

     
    </div>
  );
}

function ItemPreview({ item }: { item: Item }) {
  if (!item) return null;
  return (
    <div
      style={{
        width: item.width,
        height: item.height,
        padding: 8,
        backgroundColor: "#86efac",
        borderRadius: 6,

      }}
    >
  

    </div>
  );
}
