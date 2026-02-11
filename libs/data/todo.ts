import prisma from '../db/prisma';

export const getAllTodos = async () => {
  const todos = await prisma.todo.findMany();
  return todos;
};
