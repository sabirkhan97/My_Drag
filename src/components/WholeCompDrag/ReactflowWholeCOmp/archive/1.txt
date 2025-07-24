import React, { useRef, useCallback, useState } from 'react';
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
import type { Connection, Edge, Node, OnConnect } from '@xyflow/react';

import '@xyflow/react/dist/style.css';
import Sidebar from './SideBar';
import { DnDProvider } from './DndContext';
import Javascript from '../WholeComp/Javascript';
import Python from '../WholeComp/Python';
import Sql from '../WholeComp/Sql';
import CustomNode from './CustomNode/CustomNode';
import CustomEdge from './customEdge/CustomEdge';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const edgeTypes = {
  custom: CustomEdge,
};

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes: Node[] = [];

let id = 0;
const getId = () => `dndnode_${id++}`;

const DnDFlow: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement | null>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const { screenToFlowPosition } = useReactFlow();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInput, setDialogInput] = useState('Yes');
  const [pendingConnection, setPendingConnection] = useState<Connection | Edge | null>(null);
  const [flowTree, setFlowTree] = useState<any>({});

  const getNodeType = (node: Node): string => {
    if (node.data.label && typeof node.data.label === 'object') {
      if ((node.data.label as any).type === Javascript) return 'javascript';
      if ((node.data.label as any).type === Python) return 'python';
      if ((node.data.label as any).type === Sql) return 'sql';
    }
    return 'unknown';
  };

  const findNodeByName = (tree: any, name: string): any => {
    if (!tree) return null;
    if (tree.name === name) return tree;
    let found = null;
    if (tree.onSuccess) {
      for (const branch of tree.onSuccess) {
        found = findNodeByName(branch, name);
        if (found) return found;
      }
    }
    if (tree.onFailure) {
      for (const branch of tree.onFailure) {
        found = findNodeByName(branch, name);
        if (found) return found;
      }
    }
    return found;
  };

  const mergeBranch = (parent: any, label: 'onSuccess' | 'onFailure', newNode: any): void => {
    if (!parent[label]) {
      parent[label] = [newNode];
    } else {
      const existingBranch = parent[label].find((branch: any) => branch.name === newNode.name);
      if (existingBranch) {
        if (newNode.onSuccess) {
          newNode.onSuccess.forEach((successNode: any) => {
            mergeBranch(existingBranch, 'onSuccess', successNode);
          });
        }
        if (newNode.onFailure) {
          newNode.onFailure.forEach((failureNode: any) => {
            mergeBranch(existingBranch, 'onFailure', failureNode);
          });
        }
      } else {
        parent[label].push(newNode);
      }
    }
  };

  const onConnect: OnConnect = useCallback((params: Edge | Connection) => {
    setPendingConnection(params);
    setDialogInput('Yes');
    setDialogOpen(true);
  }, []);

  const handleConfirmConnection = () => {
    if (!pendingConnection) return;

    const labelInput = dialogInput.trim().toLowerCase();
    if (labelInput !== 'yes' && labelInput !== 'no') {
      alert('Please enter "Yes" or "No"');
      return;
    }

    setEdges((eds) =>
      addEdge(
        {
          ...pendingConnection,
          type: 'custom',
          data: { label: labelInput },
        },
        eds
      )
    );

    const sourceNode = nodes.find((n) => n.id === pendingConnection.source);
    const targetNode = nodes.find((n) => n.id === pendingConnection.target);
    if (!sourceNode || !targetNode) return;

    const sourceName = sourceNode.id;
    const sourceType = getNodeType(sourceNode);
    const targetName = targetNode.id;
    const targetType = getNodeType(targetNode);

    const newBranch = {
      name: targetName,
      type: targetType,
      onSuccess: [],
      onFailure: [],
    };

    setFlowTree((prevTree: any) => {
      if (!prevTree || Object.keys(prevTree).length === 0) {
        return {
          name: sourceName,
          type: sourceType,
          onSuccess: labelInput === 'yes' ? [newBranch] : [],
          onFailure: labelInput === 'no' ? [newBranch] : [],
        };
      }

      const updatedTree = JSON.parse(JSON.stringify(prevTree));
      const parent = findNodeByName(updatedTree, sourceName);
      if (parent) {
        mergeBranch(parent, labelInput === 'yes' ? 'onSuccess' : 'onFailure', newBranch);
      } else {
        console.warn(`Parent node ${sourceName} not found in flow tree`);
        updatedTree.onSuccess = updatedTree.onSuccess || [];
        updatedTree.onFailure = updatedTree.onFailure || [];
        updatedTree[labelInput === 'yes' ? 'onSuccess' : 'onFailure'].push(newBranch);
      }
      return updatedTree;
    });

    setPendingConnection(null);
    setDialogOpen(false);
  };

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const label = event.dataTransfer.getData('node-label');
      if (!label) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      let component: React.ReactNode;
      switch (label) {
        case 'javascript':
          component = <Javascript />;
          break;
        case 'python':
          component = <Python />;
          break;
        case 'sql':
          component = <Sql />;
          break;
        default:
          return;
      }

      const newNode: Node = {
        id: getId(),
        type: 'custom',
        position,
        data: { label: component },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  const handleExportButton = () => {
    console.log('Full flowTree JSON:', JSON.stringify(flowTree, null, 2));
  };

  return (
    <>
      <div className="flex h-screen">
        <button
          onClick={handleExportButton}
          className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 absolute top-4 right-4 z-10"
        >
          Export JSON
        </button>

        <Sidebar />
        <div className="flex-1 relative" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            attributionPosition="top-right"
            className="react-flow"
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enter Yes or No</DialogTitle>
          </DialogHeader>
          <Input
            value={dialogInput}
            onChange={(e) => setDialogInput(e.target.value)}
            placeholder="Yes or No"
          />
          <DialogFooter>
            <Button onClick={handleConfirmConnection}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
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