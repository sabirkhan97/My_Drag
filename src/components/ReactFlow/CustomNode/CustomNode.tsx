import React, { useState, useRef } from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';



type NodeShape = 'rectangle' | 'circle' | 'triangle' | 'square';

const CustomNode = ({
  id,
  data,
}: {
  id: string;
  data: {
    label: string;
    onRemove?: (id: string) => void;
    onChangeShape?: (id: string, shape: NodeShape) => void;
  };
}) => {
  const [currentShape, setCurrentShape] = useState<NodeShape>('rectangle');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState("")
  const nodeRef = useRef<HTMLDivElement>(null);

  const getShapeStyle = () => {
    switch (currentShape) {
      case 'circle':
        return { borderRadius: '50%' };
      case 'triangle':
        return {
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          backgroundColor: 'white',
        };
      case 'square':
        return { borderRadius: '0%' };
      default:
        return { borderRadius: '6px' };
    }
  };

  const handleShapeChange = (shape: NodeShape) => {
    setCurrentShape(shape);
    data.onChangeShape?.(id, shape);
    setDropdownOpen(false);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (nodeRef.current && nodeRef.current.contains(e.target as Node)) {
      setDropdownOpen((open) => !open);
    }
  };


  return (
    <div
      ref={nodeRef}
      onDoubleClick={handleDoubleClick}
      className="relative bg-white border border-gray-200 min-w-[100px] p-1.5 min-h-[20px] text-center flex items-center justify-center cursor-pointer"
      style={{
        resize: 'both',
        overflow: 'hidden',
        backgroundColor: backgroundColor,
        ...getShapeStyle(),
      }}

      
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-400" />

      <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
        <DropdownMenuTrigger className="absolute top-1 right-1 focus:outline-none">
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="cursor-pointer">
              Change Shape
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem
                className="cursor-pointer flex items-center gap-2"
                onClick={() => handleShapeChange('rectangle')}
              >
                <div className="w-3 h-3 border" /> Rectangle
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer flex items-center gap-2"
                onClick={() => handleShapeChange('circle')}
              >
                <div className="w-3 h-3 border rounded-full" /> Circle
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer flex items-center gap-2"
                onClick={() => handleShapeChange('triangle')}
              >
                <div
                  className="w-3 h-3"
                  style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
                />{' '}
                Triangle
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer flex items-center gap-2"
                onClick={() => handleShapeChange('square')}
              >
                <div className="w-3 h-3 border" /> Square
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuItem
            className="cursor-pointer text-red-500 focus:text-red-500"
            onClick={() => data.onRemove?.(id)}
          >
            Remove Node
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="font-sm text-sm text-gray-700 truncate px-2">{data.label}</div>

      <Handle type="source" position={Position.Bottom} className="!bg-gray-400" />
    </div>
  );
};

export default CustomNode;
