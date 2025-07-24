import { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";


interface Tabs {
  id: string;
  title: string;
  isActive: Boolean;
  isDirty: Boolean;
}
const JupyterTabs = () => {
  const [tabs, setTabs] = useState<Tabs[]>([
    { id: '1', title: 'Untitled.ipynb', isActive: true, isDirty: false },
  ])

  const addTab = () => {
    const NewId = (tabs.length + 1).toString()
    setTabs([
      ...tabs.map(tab => ({ ...tab, isActive: false })),
      { id: NewId, title: "Launcher", isActive: true, isDirty: false }
    ])
  }

  const switchTab = (id: string) => {
    setTabs(tabs.map(tab => ({
      ...tab,
      isActive: tab.id === id
    })))
  }

  const closeTabs = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const newTabs = tabs.filter(tab => tab.id !== id)
    if (newTabs.length > 0) {
      const wasActive = tabs.find(tab => tab.id === id)?.isActive;
      if (wasActive) {
        newTabs[newTabs.length - 1].isActive = true;
      }
    }

    setTabs(newTabs);
  }

  return (
    <div className="flex items-center bg-gray-100 border-b border-gray-300">
      <div className="flex overflow-x-auto scrollbar-hide">
        {
          tabs.map(tab => (
            <div
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`flex items-center px-3 py-2 border-r border-gray-300 cursor-pointer whitespace-nowrap ${tab.isActive
                  ? 'bg-white border-t-2 border-t-blue-500'
                  : 'bg-gray-50 hover:bg-gray-200'
                }`}
            >
              <span className={`text-sm ${tab.isDirty ? 'font-semibold' : ''}`}>
                {tab.title}
              </span>
              {tab.isDirty && <span className="ml-1 text-gray-500">•</span>}
              <button
                onClick={(e) => closeTabs(tab.id, e)}
                className="ml-2 p-1 rounded-full hover:bg-gray-300"
              >
                <FaTimes className="w-3 h-3" />
              </button>
            </div>
          ))}

      </div>

      <button
        onClick={addTab}
        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-200"
      >
        <FaPlus className="w-4 h-4" />
      </button>

    </div>

  )
}
export default JupyterTabs
