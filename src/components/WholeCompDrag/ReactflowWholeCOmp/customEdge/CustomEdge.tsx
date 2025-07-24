import React, { useState } from 'react';
import { BaseEdge, EdgeLabelRenderer, getBezierPath } from '@xyflow/react';
import type { EdgeProps } from '@xyflow/react';

const CustomEdge: React.FC<EdgeProps> = ({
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
}) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [labelText, setLabelText] = useState(
    typeof data?.label === 'string' || typeof data?.label === 'number'
      ? String(data.label)
      : 'Label'
  );


  const handleDoubleClick = () => setIsEditing(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLabelText(e.target.value);
  };

  const handleBlur = () => {
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
    }
  };

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: '#3b82f6',
          strokeWidth: 2,
          ...style,
        }}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
        className='absolute text-sm bg-white border border-gray-300 rounded shadow p-1'
          style={{
           
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
          
            pointerEvents: 'all',
          }}
          onClick={handleDoubleClick}
        >
          {isEditing ? (
            <input
              autoFocus
              value={labelText}
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className='font-medium text-gray-800 border-none outline-none bg-transparent min-w-2.5'
            />
          ) : (
            labelText
          )}
        </div>
      </EdgeLabelRenderer>
    </>
  );
};

export default CustomEdge;
