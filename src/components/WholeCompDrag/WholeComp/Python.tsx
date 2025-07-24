import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { SiPython } from "react-icons/si";

const Python = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = (e:any) => {
    e.preventDefault();
    setClickCount(prev => prev + 1);
    
    setTimeout(() => {
      setClickCount(0);
    }, 300);
    
    if (clickCount + 1 >= 2) {
      setDropdownOpen(prev => !prev);
      setClickCount(0);
    }
  };

  return (
    <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
      <DropdownMenuTrigger 
          onClick={handleClick}
          className="flex items-center gap-2 px-3 py-2 rounded font-semibold text-sm focus:outline-none cursor-pointer"
        >
          <SiPython size={20} />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="bg-white shadow-xl rounded-md p-4 w-96 text-sm space-y-4"
        sideOffset={8}
      >
        <div>
          <h3 className="text-lg font-semibold text-blue-700">Python Overview</h3>
          <p>
            Python is a popular high-level, interpreted language focused on code readability and simplicity. It's widely used in data science, automation, backend development, and more.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-800">Key Features:</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700">
            <li>Clean and readable syntax</li>
            <li>Dynamic typing & automatic memory management</li>
            <li>Supports OOP, procedural, and functional paradigms</li>
            <li>Large standard library</li>
            <li>Cross-platform support</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-800">Common Properties / Concepts:</h4>
          <ul className="list-disc pl-5 space-y-1 text-gray-700">
            <li><strong>self:</strong> Represents instance of a class</li>
            <li><strong>__init__:</strong> Constructor method</li>
            <li><strong>len():</strong> Get length of list, string, etc.</li>
            <li><strong>type():</strong> Check object type</li>
            <li><strong>isinstance():</strong> Check instance type</li>
            <li><strong>dir():</strong> List all attributes of object</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-800">Example:</h4>
          <pre className="bg-gray-100 p-2 rounded text-xs text-gray-800 overflow-x-auto">
{`class Animal:
    def __init__(self, name):
        self.name = name

dog = Animal("Buddy")
print(dog.name)  # Output: Buddy`}
          </pre>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Python;