export default function CreateTodo() {
  return (
    <main className="w-full px-10 pt-8 pb-14">
      <div className="bg-white rounded-2xl px-10 py-8 flex flex-col gap-8">
        <h6>Create Todo</h6>
        <form className="flex flex-col gap-6 w-full">
          <div>
            <input
              type="text"
              className="border border-gray-300 rounded-lg px-3 py-1.5 outline-none w-full"
              placeholder="Enter todo title"
            />
          </div>
          <div className="flex gap-4 py-4">
            <div>
              <input type="radio" />
              <label>Pending</label>
            </div>
            <div>
              <input type="radio" />
              <label>Completed</label>
            </div>
          </div>
          <div></div>
        </form>
      </div>
    </main>
  );
}
