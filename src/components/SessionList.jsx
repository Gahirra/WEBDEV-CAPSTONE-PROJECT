function SessionList({ sessions }) {
  return (
    <div className="sessions">
      <h3>Session History</h3>

      {sessions.length === 0 && <p>No sessions yet</p>}

      <ul>
        {sessions.map((s, index) => {
            const minutes = Math.floor(s.time / 60);
            const seconds = s.time % 60;

           return (
            <li key={index}>
            {s.task} - {minutes}:{seconds < 10 ? "0" : ""}{seconds}
            </li>
  );
})}
      </ul>
    </div>
  );
}

export default SessionList;