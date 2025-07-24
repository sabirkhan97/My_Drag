import React from 'react';
import { useDnD } from './DndContext';

const Sidebar: React.FC = () => {
  const [_, setType] = useDnD();

  const onDragStart = (
    event: React.DragEvent,
    nodeType: string,
    label: string
  ) => {
    setType(nodeType);
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('node-label', label.toLowerCase()); 
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-60 bg-gray-100 border-l border-gray-300 p-4 space-y-4">

      <div
        className="p-2 bg-blue-100 border border-blue-300 rounded cursor-move text-center hover:bg-blue-200"
        draggable
        onDragStart={(event) => onDragStart(event, 'custom', 'javascript')}
      >
        JavaScript
      </div>

      <div
        className="p-2 bg-gray-200 border border-gray-400 rounded cursor-move text-center hover:bg-gray-300"
        draggable
        onDragStart={(event) => onDragStart(event, 'custom', 'python')}
      >
        Python
      </div>

      <div
        className="p-2 bg-green-100 border border-green-300 rounded cursor-move text-center hover:bg-green-200"
        draggable
        onDragStart={(event) => onDragStart(event, 'custom', 'sql')}
      >
        SQL
      </div>
    </aside>
  );
};

export default Sidebar;
