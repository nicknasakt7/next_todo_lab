import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Edit Todo',
};
export default async function EditTodo(
  props: PageProps<'/todo/[todoId]/edit'>,
) {
  const { todoId } = await props.params;

  console.log(todoId);
  return <div>Edit Todo</div>;
}
