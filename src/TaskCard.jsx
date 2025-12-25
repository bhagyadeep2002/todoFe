function TaskCard({ id, taskTitle, taskDescription, completeTask }) {
  return (
    <>
      <div className="bg-indigo-500 inline-block rounded-xl shadow-md shadow-black m-5">
        <div id="task-info" className="flex flex-col p-5">
          <h1 className="font-bold text-xl text-white">{taskTitle}</h1>
          <p className="my-3 font-semibold">{taskDescription}</p>
          <button
            className="bg-indigo-700 rounded-md shadow-sm shadow-black font-medium text-emerald-300 mt-5"
            onClick={() => {
              console.log(id);
              completeTask(id);
            }}
          >
            Complete
          </button>
        </div>
      </div>
    </>
  );
}

export default TaskCard;
