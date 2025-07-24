import { useState, useRef, useEffect } from 'react';
import ShowOutputNotepad from './ShowOutputNotepad';
import { Clipboard, Copy, Play, Plus, PlusIcon, Rewind, RotateCcw, Save, Scissors, XIcon } from 'lucide-react';
import JupyterToolbar from './Navbar';
import JupyterLauncher from './LauncherModal'; // Import your launcher component

interface Tab {
  id: string;
  title: string;
  type: 'notebook' | 'launcher';
  active: boolean;
}

interface NotebookCell {
  id: string;
  content: string;
  output: string;
}

const Notepad: React.FC = () => {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', title: 'Untitled.ipynb', type: 'notebook', active: true }
  ]);
  const [cells, setCells] = useState<NotebookCell[]>([{ id: generateId(), content: '', output: '' }]);
  const textareaRefs = useRef<(HTMLTextAreaElement | null)[]>([]);

  useEffect(() => {
    textareaRefs.current.forEach(textarea => {
      if (textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
      }
    });
  }, [cells]);

  function generateId(): string {
    return Math.random().toString(36).substring(2, 9);
  }

  const addCell = (index: number) => {
    const newCells = [...cells];
    newCells.splice(index + 1, 0, { id: generateId(), content: '', output: '' });
    setCells(newCells);
  };

  const removeCell = (id: string) => {
    if (cells.length > 1) {
      setCells(cells.filter(cell => cell.id !== id));
    }
  };

  const handleTextChange = (id: string, newContent: string) => {
    setCells(cells.map(cell =>
      cell.id === id ? { ...cell, content: newContent } : cell
    ));
  };

  const handleRun = (id: string) => {
    setCells(cells.map(cell => {
      if (cell.id === id) {
        return { ...cell, output: cell.content };
      }
      return cell;
    }));
  };

  const switchTab = (id: string) => {
    setTabs(tabs.map(tab => ({
      ...tab,
      active: tab.id === id
    })));
  };

  const closeTab = (id: string) => {
    if (tabs.length > 1) {
      const newTabs = tabs.filter(tab => tab.id !== id);
      if (tabs.find(tab => tab.id === id)?.active && newTabs.length > 0) {
        newTabs[newTabs.length - 1].active = true;
      }
      setTabs(newTabs);
    }
  };

  const addNewTab = (type: 'notebook' | 'launcher' = 'notebook', title?: string) => {
    const newId = generateId();
    const newTab = {
      id: newId,
      title: title || (type === 'notebook' ? `Untitled-${newId}.ipynb` : 'Launcher'),
      type,
      active: true
    };
    
    setTabs([
      ...tabs.map(tab => ({ ...tab, active: false })),
      newTab
    ]);
    
    if (type === 'notebook') {
      setCells([{ id: generateId(), content: '', output: '' }]);
    }
  };

  useEffect(() => {
    textareaRefs.current = textareaRefs.current.slice(0, cells.length);
  }, [cells.length]);

  const activeTab = tabs.find(tab => tab.active);

  return (
    <div>
      <div className="flex items-center border-b">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`flex items-center px-4 py-2 border-r cursor-pointer ${
              tab.active ? 'bg-white border-t-2 border-t-blue-500' : 'bg-gray-100'
            }`}
            onClick={() => switchTab(tab.id)}
          >
            <span className="text-sm">{tab.title}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.id);
              }}
              className="ml-2 p-1 rounded-full hover:bg-gray-200"
            >
              <XIcon className="h-3 w-3" />
            </button>
          </div>
        ))}
        <button
          onClick={() => addNewTab('launcher')}
          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-100"
        >
          <PlusIcon className="h-4 w-4" />
        </button>
      </div>

      <div>
        <JupyterToolbar />
      </div>

      {activeTab?.type === 'notebook' ? (
        <div className="notebook-container mx-auto max-w-7xl shadow-lg pl-6 pr-6 pb-1 mb-1.5 mt-3">
          {cells.map((cell, index) => (
            <div key={cell.id} className="cell-container mb-6">
              <div className="bg-white overflow-hidden border-l-4 border-blue-500">
                <div className="flex items-center bg-gray-100 px-4 py-2 border-b border-gray-300">
                  <span className="text-sm font-mono text-gray-600">In [{index + 1}]:</span>
                  <div className="ml-auto flex gap-2">
                    <button
                      onClick={() => handleRun(cell.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 focus:outline-none"
                    >
                      Run
                    </button>
                    <button
                      onClick={() => addCell(index)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 focus:outline-none"
                    >
                      + add
                    </button>
                    {cells.length > 1 && (
                      <button
                        onClick={() => removeCell(cell.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 focus:outline-none"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
                <textarea
                  ref={el => { textareaRefs.current[index] = el; }}
                  onChange={(e) => handleTextChange(cell.id, e.target.value)}
                  value={cell.content}
                  className="w-full p-3 text-gray-700 font-mono text-sm border-none focus:outline-none focus:ring-1 focus:ring-blue-300 resize-none overflow-hidden"
                  placeholder="Enter your code here..."
                  rows={1}
                />
              </div>
              {cell.output && (
                <div className="output-container">
                  <ShowOutputNotepad output={cell.output} />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <JupyterLauncher onCreate={(type: string) => {
          addNewTab('notebook', type);
        }} />
      )}
    </div>
  );
};

export default Notepad;