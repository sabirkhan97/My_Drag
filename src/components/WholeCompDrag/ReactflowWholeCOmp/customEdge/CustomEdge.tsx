import React, { useState } from 'react';
import { BaseEdge, EdgeLabelRenderer, getBezierPath } from '@xyflow/react';
import type { EdgeProps } from '@xyflow/react';
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { Trash2, X } from 'lucide-react';


interface CustomEdgeProps extends EdgeProps {
  onLabelClick: (id: string) => void;
  onEdgeRemove: (id: string) => void;
}

const CustomEdge: React.FC<CustomEdgeProps> = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
  onLabelClick,
  onEdgeRemove,
}) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const [showConfirm, setShowConfirm] = useState(false);


  const labelText = typeof data?.label === 'string' || typeof data?.label === 'number'
    ? String(data.label)
    : 'Label';

  const labelMap: Record<string, string> = {
    yes: 'Success',
    no: 'Failure',
  };

  const outputText = labelMap[labelText.toLowerCase()] ?? labelText;


  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    onEdgeRemove(id);
    setShowConfirm(false);
  };

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{ stroke: '#3b82f6', strokeWidth: 2, ...style }}
        markerEnd={markerEnd}
      />

      <EdgeLabelRenderer>
        <div
          className="absolute flex items-center gap-1 bg-white px-2 py-1 text-xs text-gray-700 rounded shadow-sm"
          style={{
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: 'all',
          }}
        >
          <button
            onClick={() => onLabelClick(id)}
            className="text-gray-700 hover:text-blue-600 cursor-pointer transition-colors"
          >
            {outputText}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowConfirm(true);
            }}

            className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
          // aria-label="Delete edge"
          >
            <X size={14} />
          </button>
        </div>
      </EdgeLabelRenderer>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>

        <AlertDialogContent className="sm:max-w-sm p-4">

          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-medium text-gray-900">
              Delete this edge?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 mt-3">
            <AlertDialogCancel className="text-sm">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-red-500 hover:bg-red-600 text-white text-sm"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </>
  );
};


export default CustomEdge;
