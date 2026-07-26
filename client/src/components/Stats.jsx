function Stats({ pendingCount, completedCount }) {
  return (
    <div className="stats">
      <div className="box">
        <h2>{pendingCount}</h2>
        <p>Pending</p>
      </div>

      <div className="box">
        <h2>{completedCount}</h2>
        <p>Completed</p>
      </div>
    </div>
  );
}

export default Stats;