import { simulateLoading } from '@/app/utils/simulation';

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Todo',
};

export default async function CreateTodoPage() {
  await simulateLoading(1);

  return <div className="bg-red-500">app</div>;
}
