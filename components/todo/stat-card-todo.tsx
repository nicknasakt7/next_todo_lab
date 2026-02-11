import { SquarePen, Trash2 } from 'lucide-react';
import Link from 'next/link';

type StatCardTodoProps = {
  title: string;
  status: string;
  className?: string;
};
export default async function StatCardTodo({
  status = '',
  title = '',
  className = '',
}: StatCardTodoProps) {
  return (
    <div className="border-y  border-gray-200 divide-y divide-gray-200 p-4">
      <div className={`flex justify-between items-center p-4 ${className}`}>
        <h4>{title}</h4>
        <div className="flex items-center gap-10">
          <div className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-md">
            {status}
          </div>
          <div className="flex gap-4 items-center">
            <Link
              href="/todo/xxx/edit"
              className="border border-gray-300 p-2 rounded-md text-blue-500 hover:bg-gray-50"
            >
              <SquarePen />
            </Link>
            <button className="border border-gray-300 p-2 rounded-md text-red-500 hover:bg-gray-50">
              <Trash2 />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
