/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

import { useAuthStore } from "../store/auth.store";

import {
  useCreateTask,
  useDeleteTask,
  useTasks,
  useUpdateTask,
} from "../hooks/useTasks";

import "../styles/dashboard.css";

const DashboardPage = () => {
  const navigate = useNavigate();

  const logout = useAuthStore(
    (state) => state.logout
  );

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  const [statusFilter, setStatusFilter] =
    useState("");

  const [sortBy, setSortBy] =
    useState("newest");

  const {
    data,
    isLoading,
    error,
  } = useTasks(statusFilter);

  const createTaskMutation =
    useCreateTask();

  const updateTaskMutation =
    useUpdateTask();

  const deleteTaskMutation =
    useDeleteTask();

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return (
      <h1>Something went wrong</h1>
    );
  }

  const sortedTasks = [...(data || [])].sort(
    (a: any, b: any) => {
      if (sortBy === "newest") {
        return b.id - a.id;
      }

      return a.id - b.id;
    }
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          Task Manager
        </h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <TaskForm
        isPending={
          createTaskMutation.isPending
        }
        onSubmit={(
          title,
          description,
          status
        ) => {
          createTaskMutation.mutate({
            title,
            description,
            status,
          });
        }}
      />

      <div className="dashboard-toolbar">
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
        >
          <option value="">
            All statuses
          </option>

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

        <select
          className="filter-select"
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
        >
          <option value="newest">
            Newest
          </option>

          <option value="oldest">
            Oldest
          </option>
        </select>
      </div>

      {sortedTasks.length === 0 && (
        <p className="empty-text">
          No tasks yet
        </p>
      )}

      {sortedTasks.map((task: any) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={(id) => {
            deleteTaskMutation.mutate(id);
          }}
          onStatusChange={(
            id,
            status
          ) => {
            updateTaskMutation.mutate({
              id,
              data: {
                status,
              },
            });
          }}
          onEdit={(id, data) => {
            updateTaskMutation.mutate({
              id,
              data,
            });
          }}
        />
      ))}
    </div>
  );
};

export default DashboardPage;