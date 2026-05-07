import { useState } from "react";

import "../styles/task-card.css";

type Props = {
  task: {
    id: number;
    title: string;
    description: string;
    status: string;
  };

  onDelete: (id: number) => void;

  onStatusChange: (
    id: number,
    status: string
  ) => void;

  onEdit: (
    id: number,
    data: {
      title: string;
      description: string;
    }
  ) => void;
};

const TaskCard = ({
  task,
  onDelete,
  onStatusChange,
  onEdit,
}: Props) => {
  const [isEditing, setIsEditing] =
    useState(false);

  const [title, setTitle] = useState(
    task.title
  );

  const [description, setDescription] =
    useState(task.description);

  const getStatusClass = () => {
    switch (task.status) {
      case "todo":
        return "status-todo";

      case "in_progress":
        return "status-progress";

      case "done":
        return "status-done";

      default:
        return "";
    }
  };

  const getStatusText = () => {
    switch (task.status) {
      case "todo":
        return "🔴 Todo";

      case "in_progress":
        return "🟡 In Progress";

      case "done":
        return "🟢 Done";

      default:
        return "";
    }
  };

  const handleSave = () => {
    onEdit(task.id, {
      title,
      description,
    });

    setIsEditing(false);
  };

  return (
    <div className="task-card">
      <div className="task-card-top">
        {isEditing ? (
          <input
            className="task-input task-edit-title"
            value={title}
            maxLength={50}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />
        ) : (
          <h3 className="task-card-title">
            {task.title}
          </h3>
        )}

        <span
          className={`task-status ${getStatusClass()}`}
        >
          {getStatusText()}
        </span>
      </div>

      {isEditing ? (
        <textarea
          className="task-input task-edit-textarea"
          value={description}
          maxLength={70}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />
      ) : (
        <p className="task-card-description">
          {task.description}
        </p>
      )}

      <div className="task-card-footer">
        <select
          className="task-select"
          value={task.status}
          onChange={(e) =>
            onStatusChange(
              task.id,
              e.target.value
            )
          }
        >
          <option value="todo">
            Todo
          </option>

          <option value="in_progress">
            In Progress
          </option>

          <option value="done">
            Done
          </option>
        </select>

        <div className="task-actions">
          {isEditing ? (
            <>
              <button
                className="save-btn"
                onClick={handleSave}
              >
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() =>
                  setIsEditing(false)
                }
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="edit-btn"
                onClick={() =>
                  setIsEditing(true)
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  onDelete(task.id)
                }
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;