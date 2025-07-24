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

type SidebarItemType = {
  id: string;
  name: string;
  date: string;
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

export default function FreeDragWithSortable() {
  const [items, setItems] = useState<Item[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zIndexCounter, setZIndexCounter] = useState(10);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const sidebarItems: SidebarItemType[] = [
    { id: "task-a", name: "Task A", date: "2025-07-01" },
    { id: "task-b", name: "Task B", date: "2025-07-02" },
    { id: "task-c", name: "Task C", date: "2025-07-03" },
    { id: "task-d", name: "Task D", date: "2025-07-04" },
    { id: "task-e", name: "Task E", date: "2025-07-05" },
    { id: "task-f", name: "Task F", date: "2025-07-06" },
    { id: "task-g", name: "Task G", date: "2025-07-07" },
    { id: "task-h", name: "Task H", date: "2025-07-08" },
    { id: "task-i", name: "Task I", date: "2025-07-09" },
    { id: "task-j", name: "Task J", date: "2025-07-10" },
    { id: "task-k", name: "Task K", date: "2025-07-11" },
    { id: "task-l", name: "Task L", date: "2025-07-12" },
    { id: "task-m", name: "Task M", date: "2025-07-13" },
    { id: "task-n", name: "Task N", date: "2025-07-14" },
    { id: "task-o", name: "Task O", date: "2025-07-15" },
    { id: "task-p", name: "Task P", date: "2025-07-16" },
    { id: "task-q", name: "Task Q", date: "2025-07-17" },
    { id: "task-r", name: "Task R", date: "2025-07-18" },
    { id: "task-s", name: "Task S", date: "2025-07-19" },
    { id: "task-t", name: "Task T", date: "2025-07-20" },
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

    // Bring clicked item to front by increasing zIndex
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

  // Handle resize callback from child
  const handleResize = (uid: string, width: number, height: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.uid === uid
          ? {
            ...i,
            width,
            height,
          }
          : i
      )
    );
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
                onResize={handleResize}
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
  onResize,
}: {
  item: Item;
  onResize: (uid: string, width: number, height: number) => void;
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
    backgroundColor: isDragging ? "#86efac" : "#a7f3d0",
    borderRadius: 6,
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    userSelect: "none",
    padding: 8,
    zIndex: item.zIndex,
    transition,
  };

  // Resize handling
  const handleResizeStart = (e: React.PointerEvent) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = item.width;
    const startH = item.height;

    const onPointerMove = (ev: PointerEvent) => {
      const newW = Math.max(50, startW + ev.clientX - startX);
      const newH = Math.max(30, startH + ev.clientY - startY);
      onResize(item.uid, newW, newH);
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const handleClick = () => {
    onResize(item.uid, item.width, item.height);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={handleClick}
    >
      <strong>{item.name}</strong>
      <div className="text-xs">{item.date}</div>
      <div
        onPointerDown={handleResizeStart}
        style={{
          position: "absolute",
          right: 4,
          bottom: 4,
          width: 12,
          height: 12,
          backgroundColor: "#059669",
          borderRadius: 2,
          cursor: "nwse-resize",
          userSelect: "none",
        }}
      />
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
      <strong>{item.name}</strong>
      <div className="text-xs">{item.date}</div>
    </div>
  );
}
