import "./TaskStatus.css";

const TaskStatus = ({ tasks, resolvedTasks, onComplete }) => {
  return (
    <aside className="task-status">
      <h2 className="task-status-title">Task Status</h2>

      {tasks.length === 0 ? (
        <p className="task-empty">Select a ticket to add to Task Status</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task.id} className="task-item">
              <p className="task-item-title">{task.title}</p>
              <button
                className="btn-complete"
                onClick={() => onComplete(task)}
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      )}

      <h2 className="task-status-title resolved-title">Resolved Task</h2>
      {resolvedTasks.length === 0 ? (
        <p className="task-empty">No resolved tasks yet.</p>
      ) : (
        <div className="resolved-list">
          {resolvedTasks.map((task) => (
            <div key={task.id} className="resolved-item">
              {task.title}
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};

export default TaskStatus;
