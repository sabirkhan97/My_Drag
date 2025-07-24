import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { DiJavascript } from "react-icons/di";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Javascript = () => {
  const [file, setFile] = useState<File | null>(null);
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState(false);




  return (
    <div>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          className="flex items-center gap-2 px-3 py-2 rounded font-semibold text-sm"
          onClick={(e) => e.preventDefault()}
          onDoubleClick={(e) => {
            e.preventDefault();
            setOpen(!open);
          }}


        >
          <DiJavascript size={20} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-white shadow-xl rounded-md p-4 w-96 text-sm space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-yellow-600">JavaScript Overview</h3>
            <p className="text-gray-700">
              JavaScript is a versatile programming language used primarily for web development, enabling interactive and dynamic user experiences.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-1">Key Features:</h4>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Event-driven programming</li>
              <li>Asynchronous programming with promises and async/await</li>
              <li>Rich ecosystem of libraries and frameworks</li>
              <li>Cross-platform compatibility</li>
              <li>Dynamic typing and prototype-based inheritance</li>
              <li>Support for modern ES6+ features</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Upload & Contact</h4>
            <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-1">
              Choose File
            </label>
            <Input
              id="file"
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mb-3"
            />

            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mb-3"
            />

            <Button
              onClick={() => alert(`File: ${file ? file.name : "None selected"}\nEmail: ${email}`)}
              className="bg-yellow-600 hover:bg-yellow-700 text-white w-full"
            >
              Submit
            </Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Javascript;
