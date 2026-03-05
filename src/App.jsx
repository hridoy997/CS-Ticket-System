import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import TicketCard from "./components/TicketCard";
import TaskStatus from "./components/TaskStatus";
import Footer from "./components/Footer";
import initialTickets from "./data/tickets";

import "./App.css";

function App() {
  const [tickets, setTickets] = useState(initialTickets);
  const [taskList, setTaskList] = useState([]);
  const [resolvedList, setResolvedList] = useState([]);

  const inProgressCount = taskList.length;
  const resolvedCount = resolvedList.length;

  const handleAddToTask = (ticket) => {
    const alreadyAdded = taskList.some((t) => t.id === ticket.id);
    if (alreadyAdded) {
      toast.info(`"${ticket.title}" is already in Task Status.`, {
        position: "top-right",
        autoClose: 2500,
      });
      return;
    }
    setTaskList((prev) => [...prev, ticket]);
    toast.success(`"${ticket.title}" added to Task Status!`, {
      position: "top-right",
      autoClose: 3000,
    });
  };

  const handleComplete = (task) => {
    setTaskList((prev) => prev.filter((t) => t.id !== task.id));
    setResolvedList((prev) => [...prev, task]);
    setTickets((prev) => prev.filter((t) => t.id !== task.id));

    toast.success(`"${task.title}" marked as resolved! ✅`, {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return (
    <>
      <ToastContainer />
      <Navbar />
      <Banner inProgressCount={inProgressCount} resolvedCount={resolvedCount} />

      <main className="main-section">
        <div className="tickets-area">
          <h2 className="section-title">Customer Tickets</h2>
          <div className="tickets-grid">
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onAddToTask={handleAddToTask}
              />
            ))}
          </div>
        </div>

        <TaskStatus
          tasks={taskList}
          resolvedTasks={resolvedList}
          onComplete={handleComplete}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
