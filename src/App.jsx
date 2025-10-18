import { useEffect, useState } from "react";
import "./App.css";

// Función para solicitar permiso de notificaciones
const requestNotificationPermission = async () => {
  if ("Notification" in window) {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return false;
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Cargar desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Pedir permiso de notificación
  useEffect(() => {
    requestNotificationPermission().then((granted) =>
      setNotificationsEnabled(granted)
    );
  }, []);

  const notify = (title, body) => {
    if (notificationsEnabled && "Notification" in window) {
      new Notification(title, { body, icon: "/icons/icon-192x192.png" });
    }
  };

  const addTask = () => {
    if (newTask.trim() === "") return;
    const newItem = { id: Date.now(), text: newTask, done: false };
    setTasks([...tasks, newItem]);
    setNewTask("");
    notify("Nueva tarea añadida ✅", newItem.text);
  };

  const toggleTask = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setTasks(updated);
    const toggled = updated.find((t) => t.id === id);
    if (toggled.done) notify("Tarea completada 🎉", toggled.text);
  };

  const deleteTask = (id) => {
    const deleted = tasks.find((t) => t.id === id);
    setTasks(tasks.filter((t) => t.id !== id));
    notify("Tarea eliminada ❌", deleted.text);
  };

  return (
    <div className="app-container">
      <h1 className="title">📝 ToDo PWA</h1>

      <div className="input-container">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <button onClick={addTask}>Agregar</button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <p className="empty-text">No hay tareas aún</p>
        ) : (
          tasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.done ? "done" : ""}`}
            >
              <span onClick={() => toggleTask(task.id)}>{task.text}</span>
              <button onClick={() => deleteTask(task.id)}>✕</button>
            </li>
          ))
        )}
      </ul>

      <footer className="footer">
        {notificationsEnabled
          ? "🔔 Notificaciones activadas"
          : "🔕 Notificaciones desactivadas"}
      </footer>
    </div>
  );s
}

export default App;
