import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Trash, Trash2, X } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';

interface CustomNodeProps {
  id: string;
  data: {
    label: React.ReactNode;
    onRemove?: (id: string) => void;
  };
  selectedNodeId: string | null;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
}

const CustomNode: React.FC<CustomNodeProps> = ({
  id,
  data,
  selectedNodeId,
  setSelectedNodeId,
}) => {
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  const isSelected = selectedNodeId === id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedNodeId(id);
  };

  const handleRemoveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowConfirm(true);
  };

  const handleConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    data.onRemove?.(id);
    setShowConfirm(false);
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowConfirm(false);
  };

  return (
    <div
      onClick={handleClick}
      style={{ backgroundColor: isSelected ? '#ccffff' : '#ffffff' }}
      className="border border-gray-300 rounded-md shadow p-3 text-center relative cursor-pointer"
    >
      {data.onRemove && !showConfirm && (
        <button
          onClick={handleRemoveClick}
          className="absolute top-1 right-1 text-red-600 hover:text-red-700 rounded-full p-[2px] text-sm font-bold cursor-pointer"
          aria-label="Remove node"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      )}

      {showConfirm && (
        <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
          <AlertDialogContent className="sm:max-w-sm p-4">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-sm font-medium text-gray-900">
                Delete this Node?
              </AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogFooter className="gap-2 mt-3">
              <AlertDialogCancel onClick={handleCancel} className="text-sm">
                No
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleConfirm}
                className="bg-red-500 hover:bg-red-600 text-white text-sm"
              >
                Yes
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      <Handle type="source" position={Position.Top} className="!bg-gray-400" id="top-source" />
      <Handle type="target" position={Position.Top} className="!bg-gray-600" id="top-target" />

      <div className="text-sm font-medium text-gray-800">{data.label}</div>

      <Handle type="source" position={Position.Right} className="!bg-gray-400" id="right-source" />
      <Handle type="target" position={Position.Right} className="!bg-gray-600" id="right-target" />

      <Handle type="source" position={Position.Left} className="!bg-gray-400" id="left-source" />
      <Handle type="target" position={Position.Left} className="!bg-gray-600" id="left-target" />

      <Handle type="source" position={Position.Bottom} className="!bg-gray-400" id="bottom-source" />
      <Handle type="target" position={Position.Bottom} className="!bg-gray-600" id="bottom-target" />
    </div>
  );
};

export default CustomNode;
