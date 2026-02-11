export default function StatCardTodoListLoading() {
  return (
    <div className="flex justify-between items-center">
      <div className="w-80 h-7 m-7 bg-gray-200 animate-pulse rounded"></div>
      <div className="flex">
        <div className="w-30 h-7 m-7 bg-gray-200 animate-pulse rounded"></div>
        <div className="w-10 h-7 m-7 bg-gray-200 animate-pulse rounded"></div>
        <div className="w-10 h-7 m-7 bg-gray-200 animate-pulse rounded"></div>
      </div>
    </div>
  );
}
