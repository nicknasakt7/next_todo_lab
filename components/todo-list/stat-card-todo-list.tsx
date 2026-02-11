import { SquarePen, Trash2 } from 'lucide-react';

type TodoItemProps = {
  title: string;
  status: 'pending' | 'completed';
};
export default async function StatCardTodoList({
  title,
  status,
}: TodoItemProps) {
  return (
    <div>
      <div className={'flex justify-between items-center'}>
        <h4>{title}</h4>
        <div className="flex items-center gap-6 p-1">
          <div className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-md">
            {status}
          </div>
          <div className="flex gap-4 items-center">
            <button className="border border-gray-300 p-2 rounded-md text-red-500 hover:bg-gray-50">
              <SquarePen className="text-blue-500" />
            </button>
            <button className="border border-gray-300 p-2 rounded-md text-red-500 hover:bg-gray-50">
              <Trash2 />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
