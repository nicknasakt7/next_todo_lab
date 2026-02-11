import { simulateLoading } from '@/app/utils/simulation';
import CreateTodo from '@/components/todo/create-todo';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Todo',
};

export default async function CreateTodoPage() {
  await simulateLoading(1);
  return (
    <>
      <CreateTodo />
    </>
  );
}
