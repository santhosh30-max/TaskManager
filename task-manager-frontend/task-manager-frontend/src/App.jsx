import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import TaskListPage from "./pages/TaskListPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<TaskListPage key="all" view="all" />} />
        <Route path="completed" element={<TaskListPage key="completed" view="completed" />} />
        <Route path="pending" element={<TaskListPage key="pending" view="pending" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
