import React from 'react';
import { Handle, Position } from '@xyflow/react';

interface CustomNodeProps {
  id: string;
  data: {
    label: React.ReactNode;
  };
}

const CustomNode: React.FC<CustomNodeProps> = ({ id, data }) => {


  return (
    <div className="bg-white border border-gray-300  rounded-md shadow p-3  min-10 text-center relative">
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
