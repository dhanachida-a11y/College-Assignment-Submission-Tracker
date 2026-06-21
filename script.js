import { useState } from "react";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Fill all fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "Pending",
    };

    setAssignments([...assignments, newAssignment]);
    setTitle("");
    setSubject("");
    setDueDate("");
  };

  const updateStatus = (id) => {
    setAssignments(
      assignments.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Pending"
                  ? "Submitted"
                  : item.status === "Submitted"
                  ? "Late"
                  : "Pending",
            }
          : item
      )
    );
  };

  const total = assignments.length;
  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;
  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;
  const late = assignments.filter(
    (a) => a.status === "Late"
  ).length;

  return (
    <div style={{ padding: "20px" }}>
      <h1>College Assignment Submission Tracker</h1>

      <h3>Summary</h3>
      <p>Total: {total}</p>
      <p>Submitted: {submitted}</p>
      <p>Pending: {pending}</p>
      <p>Late: {late}</p>

      <h3>Add Assignment</h3>

      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <br /><br />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <br /><br />

      <button onClick={addAssignment}>Add Assignment</button>

      <h3>Assignment List</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {assignments.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.subject}</td>
              <td>{item.dueDate}</td>
              <td>{item.status}</td>
              <td>
                <button onClick={() => updateStatus(item.id)}>
                  Change Status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
