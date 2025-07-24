interface ShowOutputNotepadProps {
  output: string;
}

const ShowOutputNotepad: React.FC<ShowOutputNotepadProps> = ({ output }) => {
  return (
    <div className="mt-0.5 bg-red-200  border-l-4 border-blue-500">
      <pre className="mt-2 p-4 bg-red-200 text-gray-700  whitespace-pre-wrap">
        {output}
      </pre>
    </div>
  );
};

export default ShowOutputNotepad;
