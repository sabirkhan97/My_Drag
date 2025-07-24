import { FaSave, FaPlus, FaCut, FaCopy, FaPaste, FaPlay, FaRedo, FaStepBackward } from 'react-icons/fa';

const JupyterToolbar = () => {
  return (
    <div className="flex justify-between items-center bg-gray-100 px-4 py-2 border-b border-gray-300">
      <div className="flex gap-2">
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaSave className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaPlus className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaCut className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaCopy className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaPaste className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaPlay className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaRedo className="w-4 h-4" />
        </button>
        <button className="p-1 text-gray-700 hover:text-blue-600 hover:bg-gray-200 rounded">
          <FaStepBackward className="w-4 h-4" />
        </button>
      </div>

      <div>
        <select 
          className="text-xs font-mono bg-white border border-gray-300 rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-300 w-64"
        >
          <optgroup label="Start Python Kernel">
            <option>Python (Pyodide)</option>
            <option>Python 3.13 (XPython)</option>
          </optgroup>
          
          <optgroup label="Use No Kernel">
            <option>No Kernel</option>
          </optgroup>
          
          <optgroup label="Start Kernel">
            <option>C++17</option>
            <option>C++20</option>
            <option>C++23</option>
            <option>R 4.4.3 (xr)</option>
          </optgroup>
          
          <optgroup label="SQLite">
            <option disabled>SQLite</option>
          </optgroup>
          
          <optgroup label="Connect to Existing Python Kernel">
            <option>Untitled.ipynb (7308a8b3)</option>
          </optgroup>
        </select>
      </div>
    </div>
  );
};

export default JupyterToolbar;