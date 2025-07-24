import React from 'react';
import { useDnD } from '../DndContext/DndContext';

const nodeTypes = [

  { id: 'process', label: 'Process Node', className: 'process', bgColor: 'bg-yellow-500' },
  { id: 'decision', label: 'Decision Node', className: 'decision', bgColor: 'bg-red-500' },
  { id: 'merge', label: 'Merge Node', className: 'merge', bgColor: 'bg-purple-500' },
  { id: 'fork', label: 'Fork Node', className: 'fork', bgColor: 'bg-pink-500' },
  { id: 'join', label: 'Join Node', className: 'join', bgColor: 'bg-indigo-500' },
  { id: 'timer', label: 'Timer Node', className: 'timer', bgColor: 'bg-orange-500' },
  { id: 'error', label: 'Error Node', className: 'error', bgColor: 'bg-red-700' },
  { id: 'custom', label: 'Custom Node', className: 'custom', bgColor: 'bg-pink-500' },
  
];


const Sidebar: React.FC = () => {
  const [, setType] = useDnD();

   const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
    setType(nodeType); 
  };
  return (
    <aside className="w-64 bg-gray-100 p-4 border-l border-gray-300">
      <div className="mb-4 text-gray-700 font-semibold">
        Drag these nodes to the pane on the Left.
      </div>
      {nodeTypes.map(({ id, label, className, bgColor }) => (
        <div
          key={id}
          className={`dndnode ${className} p-2 mb-2 text-white rounded cursor-grab select-none ${bgColor}`}
          draggable
          onDragStart={(event) => onDragStart(event, id)}
        >
          {label}
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
