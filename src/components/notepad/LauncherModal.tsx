import { CodeIcon, TerminalIcon, FileTextIcon, MagnetIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface LauncherOption {
  name: string;
  icon: React.ReactNode;
  description?: string;
}

const JupyterLauncher = ({ onCreate }: { onCreate: (option: string) => void }) => {
  const notebookOptions: LauncherOption[] = [
    { name: "Python (Pyodide)", icon: <CodeIcon className="h-6 w-6" /> },
    { name: "C++17", icon: <CodeIcon className="h-6 w-6" /> },
    { name: "C++20", icon: <CodeIcon className="h-6 w-6" /> },
    { name: "C++23", icon: <CodeIcon className="h-6 w-6" /> },
    { name: "Python 3.13 (XPython)", icon: <CodeIcon className="h-6 w-6" /> },
    { name: "R 4.4.3 (xr)", icon: <CodeIcon className="h-6 w-6" /> },
    { name: "SQLite", icon: <CodeIcon className="h-6 w-6" /> },
  ];

  const consoleOptions: LauncherOption[] = [
    { name: "Python (Pyodide)", icon: <TerminalIcon className="h-6 w-6" /> },
    { name: "C++17", icon: <TerminalIcon className="h-6 w-6" /> },
    { name: "C++20", icon: <TerminalIcon className="h-6 w-6" /> },
    { name: "C++23", icon: <TerminalIcon className="h-6 w-6" /> },
    { name: "Python 3.13 (XPython)", icon: <TerminalIcon className="h-6 w-6" /> },
    { name: "R 4.4.3 (xr)", icon: <TerminalIcon className="h-6 w-6" /> },
    { name: "SQLite", icon: <TerminalIcon className="h-6 w-6" /> },
  ];

  const otherOptions: LauncherOption[] = [
    { name: "Terminal", icon: <TerminalIcon className="h-6 w-6" />, description: "System terminal" },
    { name: "Text File", icon: <FileTextIcon className="h-6 w-6" />, description: "Plain text editor" },
    { name: "Markdown File", icon: <MagnetIcon className="h-6 w-6" />, description: "Markdown editor" },
    { name: "Python File", icon: <CodeIcon className="h-6 w-6" />, description: "Python script editor" },
    { name: "R File", icon: <CodeIcon className="h-6 w-6" />, description: "R script editor" },
    { name: "Show Contextual Help", icon: <PlusIcon className="h-6 w-6" />, description: "Open help panel" },
  ];

  const jupytextOptions: LauncherOption[] = [
    { name: "SQL - Percent Format", icon: <CodeIcon className="h-6 w-6" />, description: "SQL magic commands" },
    { name: "MyST Markdown", icon: <MagnetIcon className="h-6 w-6" />, description: "Markdown with MyST extensions" },
  ];

  const renderOptions = (options: LauncherOption[], title: string) => (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="grid grid-cols-4 gap-4 p-4">
        {options.map((option, index) => (
          <Button
            key={index}
            variant="outline"
            className="h-24 flex flex-col items-center justify-center p-2 hover:bg-gray-100"
            onClick={() => onCreate(option.name)}
          >
            <div className="mb-2">{option.icon}</div>
            <span className="text-sm font-medium text-center">{option.name}</span>
            {option.description && (
              <p className="text-xs text-gray-500 text-center">{option.description}</p>
            )}
          </Button>
        ))}
      </div>
    </div>
  );

  return (
    <Card className="w-full max-w-5xl mx-auto mt-4">
      <CardHeader>
        <CardTitle>Launcher</CardTitle>
      </CardHeader>
      <CardContent>
        {renderOptions(notebookOptions, "Notebook")}
        {renderOptions(consoleOptions, "Console")}
        {renderOptions(otherOptions, "Other")}
        {renderOptions(jupytextOptions, "Jupytext")}
      </CardContent>
    </Card>
  );
};

export default JupyterLauncher;