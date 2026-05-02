import { useState } from "react";
import Timer from "./components/Timer";
import TaskInput from "./components/TaskInput";
import SessionList from "./components/SessionList";

function App() {
  const [task, setTask] = useState("");
  const [sessions, setSessions] = useState([]);

  const addSession = (time) => {
    if (!task) return;

    const newSession = {
      task,
      time,
    };

    setSessions([...sessions, newSession]);
    setTask("");
  };

  return (
  <div>

    {/* 🔥 TOP HEADING */}
    <h1 className="main-heading">FOCUS TRACKER</h1>

    <div className="main-container">
      
      {/* BOX 1 */}
      <div className="box">
        <h2>Timer</h2>
        <TaskInput task={task} setTask={setTask} />
        <Timer addSession={addSession} />
      </div>

      {/* BOX 2 */}
      <div className="box">
        <SessionList sessions={sessions} />

        <button
          className="clear-btn"
          onClick={() => setSessions([])}
        >
          Clear History
        </button>
      </div>

    </div>
  </div>
);
}

export default App;