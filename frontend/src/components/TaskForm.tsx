import { useState } from "react";

import "../styles/task-form.css";

type Props = {
  onSubmit: (
    title: string,
    description: string,
    status: string
  ) => void;

  isPending: boolean;
};

const MAX_TITLE = 50;
const MAX_DESCRIPTION = 70;

const TaskForm = ({
  onSubmit,
  isPending,
}: Props) => {
  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [status, setStatus] =
    useState("todo");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!title || !description)
      return;

    onSubmit(
      title,
      description,
      status
    );

    setTitle("");
    setDescription("");
    setStatus("todo");
  };

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
    >
      <input
        className="task-input"
        type="text"
        placeholder="Title"
        value={title}
        maxLength={MAX_TITLE}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        className="task-input"
        type="text"
        placeholder="Description"
        value={description}
        maxLength={MAX_DESCRIPTION}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <select
        className="task-input"
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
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

      <button
        className="task-btn"
        type="submit"
      >
        {isPending
          ? "Creating..."
          : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;