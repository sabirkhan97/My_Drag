import React, { useRef, useCallback, useState, useEffect } from 'react';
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






const initialNodes: Node[] = [];

let id = 0;
const getId = () => `dndnode_${id++}`;
interface FlowNode {
  name: string;
  type: string;
  nodeName?: string;
  description?: string;
  script?: string;
  onSuccess: FlowNode[];
  onFailure: FlowNode[];
}


interface ParentId {
  parentId: string;
}

const DnDFlow: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement | null>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const { screenToFlowPosition } = useReactFlow();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogInput, setDialogInput] = useState('Yes');
  const [pendingConnection, setPendingConnection] = useState<Connection | Edge | null>(null);
  const [flowTree, setFlowTree] = useState<FlowNode | null>(null);
  const [ParentId, setParentId] = useState<string>('');
  const [nodeName, setNodeName] = useState("");
  const [description, setDescription] = useState("");
  const [script, setScript] = useState("");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const [nodesForm, setNodesForm] = useState<
    { name: string; description: string; script: string }[]
  >([]);

  const nodeTypes = {
    custom: (nodeProps: any) => (
      <CustomNode
        {...nodeProps}
        selectedNodeId={selectedNodeId}
        setSelectedNodeId={setSelectedNodeId}
      />
    ),
  };

  const getNodeType = (node: Node): string => {
    if (node.data.label && typeof node.data.label === 'object') {
      if ((node.data.label as any).type === Javascript) return 'javascript';
      if ((node.data.label as any).type === Python) return 'python';
      if ((node.data.label as any).type === Sql) return 'sql';
    }
    return 'unknown';
  };

  function findNodeByName(node: FlowNode, targetName: string): FlowNode | null {
    if (node.name === targetName) return node;

    for (const child of node.onSuccess) {
      const found = findNodeByName(child, targetName);
      if (found) return found;
    }

    for (const child of node.onFailure) {
      const found = findNodeByName(child, targetName);
      if (found) return found;
    }

    return null;
  }



  const onEdgeLabelClick = (edgeId: string) => {
    const edge = edges.find((e) => e.id === edgeId);
    if (!edge) return;

    setPendingConnection(edge);
    setDialogInput('yes');
    setDialogOpen(true);
  };


  const edgeTypes = {
    custom: (props: any) => <CustomEdge {...props} onLabelClick={onEdgeLabelClick} onEdgeRemove={onEdgeRemove} />,
  };


  const handleChildClick = (id: string) => {
    setParentId(id);
    console.log('Clicked from child with parentId:', id);
    alert(`Clicked from child with parentId: ${id}`);
  };
  const [pendingFormData, setPendingFormData] = useState<null | {
    name: string;
    description: string;
    script: string;
    parentId: string;
  }>(null);


  useEffect(() => {
    if (pendingFormData && flowTree) {
      const { name, description, script, parentId } = pendingFormData;

      const updatedTree = JSON.parse(JSON.stringify(flowTree));
      const targetNode = findNodeByName(updatedTree, parentId);

      if (!targetNode) {
        console.warn(`❌ Node with id '${parentId}' not found in flowTree`);
        return;
      }


      targetNode.nodeName = name;
      targetNode.description = description;
      targetNode.script = script;

      setFlowTree(updatedTree);
      setPendingFormData(null);
      console.log("✅ Updated node in flowTree via useEffect:", targetNode);
    }
  }, [flowTree, pendingFormData]);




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
    if (params.source === params.target) {
      // alert("Cannot connect node to itself.");
      return
    }
    setPendingConnection(params);
    setDialogInput('Yes');
    setDialogOpen(true);
  }, []);

  const handleConfirmConnection = (labelInputOverride?: string) => {
    const labelInput = (labelInputOverride ?? dialogInput).trim().toLowerCase();

    if (!pendingConnection) return;

    if (labelInput !== 'yes' && labelInput !== 'no') {
      alert('Please enter "Yes" or "No"');
      return;
    }

    if ('id' in pendingConnection && edges.find(e => e.id === pendingConnection.id)) {
      setEdges((eds) =>
        eds.map((edge) => {
          if (edge.id === pendingConnection.id) {
            return {
              ...edge,
              data: {
                ...edge.data,
                label: labelInput,
              },
            };
          }
          return edge;
        })
      );
    } else {
      setEdges((eds) =>
        addEdge(
          {
            ...pendingConnection,
            type: 'custom',
            data: {
              label: labelInput,
              onEdgeLabelClick,
            },
          },
          eds
        )
      );
    }


    const targetNode = nodes.find((n) => n.id === pendingConnection.source);
    const sourceNode = nodes.find((n) => n.id === pendingConnection.target);
    if (!sourceNode || !targetNode) return;

    const sourceName = sourceNode.id;
    const sourceType = getNodeType(sourceNode);
    const targetName = targetNode.id;
    const targetType = getNodeType(targetNode);


    setFlowTree((prevTree) => {
      const newBranch: FlowNode = {
        name: targetName,
        type: targetType,
        nodeName: nodeName || targetName,
        description: description || '',
        script: script || '',
        onSuccess: [],
        onFailure: [],
      };


      if (!prevTree) {
        // Tree is empty — create root with correct branch
        return {
          name: sourceName,
          type: sourceType,
          nodeName: sourceName,
          description: 'This is a custom node',
          script: 'console.log("Hello World")',
          onSuccess: labelInput === 'yes' ? [newBranch] : [],
          onFailure: labelInput === 'no' ? [newBranch] : [],
        };
      }

      // Clone tree to avoid mutation
      const newTree = JSON.parse(JSON.stringify(prevTree)) as FlowNode;

      console.log(newTree, "New Tree")
      let sourceNodeInTree = findNodeByName(newTree, sourceName);

      if (!sourceNodeInTree) {
        // Source node not in tree yet — add it manually under root
        const fallbackRoot: FlowNode = {
          name: sourceName,
          type: sourceType,
          nodeName: sourceName,
          description: 'This is a custom node',
          script: 'Script',
          onSuccess: labelInput === 'yes' ? [newBranch] : [],
          onFailure: labelInput === 'no' ? [newBranch] : [],
        };

        mergeBranch(newTree, 'onSuccess', fallbackRoot);
        return newTree;
      }

      if (labelInput === 'yes') {
        sourceNodeInTree.onSuccess.push(newBranch);
      } else {
        sourceNodeInTree.onFailure.push(newBranch);
      }

      return newTree;
    });


    setPendingConnection(null);
    setDialogOpen(false);
  };

  const onRemoveNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId));
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
  }, []);

  const onEdgeRemove = useCallback((id: string) => {
    setEdges((eds) => eds.filter((e) => e.id !== id));
  }, []);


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

      const newNodeId = getId();
      let component: React.ReactNode;
      switch (label) {
        case 'javascript':
          component = <Javascript
            setNodeNameParent={setNodeName}
            setDescriptionParent={setDescription}
            setScriptParent={setScript}
            setNodesFormParent={setNodesForm}
            hanldePutFormValue={hanldePutFormValue}
            parentId={newNodeId}
            onChildClick={handleChildClick}
          />;
          ;
          break;
        case 'python':
          component = <Python
            parentId={newNodeId}
            onChildClick={handleChildClick}
            hanldePutFormValue={hanldePutFormValue}
          />;
          break;
        case 'sql':
          component = <Sql parentId={newNodeId}
            onChildClick={handleChildClick}
            hanldePutFormValue={hanldePutFormValue} />;
          break;
        default:
          return;
      }

      const newNode: Node = {
        id: newNodeId,
        type: 'custom',
        position,
        data: {
          label: component,
          onRemove: onRemoveNode
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );


  const hanldePutFormValue = ({
    name,
    description,
    script,
    parentId,
  }: {
    name: string;
    description: string;
    script: string;
    parentId: string;
  }) => {
    setPendingFormData({ name, description, script, parentId });
  };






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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen} >
        <DialogContent className='flex w-auto'>

          <Button onClick={() => handleConfirmConnection('yes')}>
            On Success
          </Button>

          <Button onClick={() => handleConfirmConnection('no')}>
            On Failure
          </Button>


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




