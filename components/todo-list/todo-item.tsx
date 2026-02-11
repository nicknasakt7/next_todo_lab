import { getAllTodos } from '@/libs/data/todo';
import StatCardTodoList from './stat-card-todo-list';

export default async function TodoItem() {
  const todos = await getAllTodos();
  console.log(todos);
  return (
    <div className="border-y  border-gray-200 divide-y divide-gray-200">
      {todos.map(el => (
        <StatCardTodoList key={el.id} title={el.title} status={el.status} />
      ))}
    </div>
  );
}
