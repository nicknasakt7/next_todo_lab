import { simulateLoading } from '@/app/utils/simulation';
import StatCard from '@/components/dashboard/stat-card';
import StatCardLoading from '@/components/dashboard/stat-card-loading';
import StatCardTodo from '@/components/todo/stat-card-todo';
import StatCardTodoLoading from '@/components/todo/stat-card-todo-loading';

import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Dashboard',
};

export default async function Dashboard() {
  return (
    <main className="p-8 space-y-8">
      <div className="grid grid-cols-3  items-center  gap-8">
        <Suspense fallback={<StatCardLoading />}>
          <StatCard label="Total" value={2} time={1} />
        </Suspense>
        <Suspense fallback={<StatCardLoading />}>
          <StatCard label="Completed" value={2} time={2} />
        </Suspense>
        <Suspense fallback={<StatCardLoading />}>
          <StatCard label="Pending" value={2} time={3} />
        </Suspense>
      </div>

      <section className="bg-white p-4 rounded-xl grid gap-6">
        <h1 className="text-2xl font-semibold">Latest Todo</h1>
        <div className="border-y  border-gray-200 divide-y divide-gray-200">
          <Suspense fallback={<StatCardTodoLoading />}>
            <StatCardTodo status="completed" title="meeting" />
          </Suspense>
          <Suspense fallback={<StatCardTodoLoading />}>
            <StatCardTodo status="completed" title="go to the beach" />
          </Suspense>
          <Suspense fallback={<StatCardTodoLoading />}>
            <StatCardTodo status="completed" title="go to the bank" />
          </Suspense>
          <Suspense fallback={<StatCardTodoLoading />}>
            <StatCardTodo status="completed" title="do personal project" />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
