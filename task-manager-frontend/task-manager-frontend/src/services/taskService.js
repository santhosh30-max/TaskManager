import api from "./api";

// Task shape: { id, title, description, completed }
const normalize = (task) => ({
  id: task.id,
  title: task.title ?? "",
  description: task.description ?? "",
  completed: Boolean(task.completed),
});

const taskService = {
  // GET /tasks
  async getAll() {
    const { data } = await api.get("/tasks");
    return Array.isArray(data) ? data.map(normalize) : [];
  },

  // GET /tasks/{id}
  async getById(id) {
    const { data } = await api.get(`/tasks/${id}`);
    return normalize(data);
  },

  // POST /tasks
  async create({ title, description, completed = false }) {
    const { data } = await api.post("/tasks", { title, description, completed });
    return data ? normalize(data) : null;
  },

  // PUT /tasks/{id}
  async update(id, { title, description, completed }) {
    const { data } = await api.put(`/tasks/${id}`, { id, title, description, completed });
    return data ? normalize(data) : null;
  },

  // DELETE /tasks/{id}
  async remove(id) {
    await api.delete(`/tasks/${id}`);
  },
};

export default taskService;
