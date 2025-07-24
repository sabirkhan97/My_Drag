import React, { useRef, useCallback } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  useReactFlow,
  Background,

} from '@xyflow/react';

import type {

  Connection,
  Edge,
  Node,
  OnConnect,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import Sidebar from './Siddebar/SideBar';
import CustomNode from './CustomNode/CustomNode';
import { DnDProvider, useDnD } from './DndContext/DndContext';



const nodeTypes = {
  custom: CustomNode,
  input: CustomNode,
  error: CustomNode,
  output: CustomNode,
  timer: CustomNode,
  decision: CustomNode,
  process: CustomNode,
  merge: CustomNode,
  fork: CustomNode,
  join: CustomNode,
  default: CustomNode, 
};
let id = 0;
const getId = () => `dndnode_${id++}`;

const DnDFlow: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const { screenToFlowPosition } = useReactFlow();
  const [type] = useDnD();

  const onConnect: OnConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);
  const onResize = useCallback((id: string, size: { width: number; height: number }) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? {
            ...node,
            data: {
              ...node.data,
              width: size.width,
              height: size.height,
            },
          }
          : node
      )
    );
  }, [setNodes]);
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      if (!type) return;

      const dropPosition = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: getId(),
        type: type!, 
        position: dropPosition,
        data: {
          label: `${type} node`,
          width: 150,
          height: 80,
          onRemove: (idToRemove: string) => {
            setNodes((nds) => nds.filter((node) => node.id !== idToRemove));
          },
          onResize,
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, type, setNodes, onResize]
  );




  return (
    <div className="dndflow flex h-screen">
      <Sidebar />
      <div
        className="reactflow-wrapper flex-grow border border-gray-300 rounded-lg shadow-lg"
        ref={reactFlowWrapper}
        style={{ height: '100%' }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
};

const DnDFlowWrapper: React.FC = () => (
  <ReactFlowProvider>
    <DnDProvider>
      <DnDFlow />
    </DnDProvider>
  </ReactFlowProvider>
);

export default DnDFlowWrapper;
