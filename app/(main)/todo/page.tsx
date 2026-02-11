import { simulateLoading } from '@/app/utils/simulation';

import StatCardTodoListLoading from '@/components/todo-list/stat-card-todo-list-loading';
import TodoItem from '@/components/todo-list/todo-item';
import { Plus } from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Todo',
};
export default async function TodoList(
  props: PageProps<'/todo/[todoId]/edit'>,
) {
  await simulateLoading(1);
  const { todoId } = await props.params;
  console.log(todoId);
  return (
    <div className="flex flex-col gap-4">
      <main className="px-10 pt-8 pb-14">
        <div className="bg-white rounded-2xl px-10 py-8 flex flex-col gap-8">
          <div className="flex justify-between items-center">
            <h6>Todo List</h6>
            <Link
              href={'/todo/create'}
              className="bg-gray-200 px-5 py-1.5 rounded-md hover:bg-gray-300"
            >
              <Plus />
            </Link>
          </div>

          <div className="flex justify-between items-center gap-8">
            <input
              type="text"
              className="grow border border-gray-300 rounded-lg px-3 py-1.5 outline-none"
              placeholder="Search todo..."
            />
          </div>

          {/* กล่องdivล่าง */}
          <div>
            <Suspense fallback={<StatCardTodoListLoading />}>
              <TodoItem />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
