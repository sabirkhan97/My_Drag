import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { DiSqllite } from "react-icons/di";

const Sql = () => {
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-2 rounded text-sm font-medium">
          <DiSqllite size={20}/>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="bg-white shadow-lg rounded p-4 w-72 text-sm space-y-2">
          <h3 className="text-lg font-semibold text-blue-700">SQL Overview</h3>
          <p className="text-gray-700">
            SQL (Structured Query Language) is used to interact with relational databases by performing operations such as querying, updating, and managing data.
          </p>
          <div>
            <strong className="text-gray-800">Key Features:</strong>
            <ul className="list-disc pl-5 mt-1 text-gray-700 space-y-1">
              <li><strong>Querying:</strong> Retrieve and filter data with `SELECT`, `WHERE`, `JOIN`</li>
              <li><strong>Manipulation:</strong> Insert, update, delete rows with `INSERT`, `UPDATE`, `DELETE`</li>
              <li><strong>Schema:</strong> Create and alter tables with `CREATE`, `ALTER`</li>
              <li><strong>Transactions:</strong> Control operations using `BEGIN`, `COMMIT`, `ROLLBACK`</li>
              <li><strong>Security:</strong> Grant/revoke permissions</li>
            </ul>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Sql;
