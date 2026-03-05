import "./TicketCard.css";

const priorityClass = {
  high: "priority-high",
  medium: "priority-medium",
  low: "priority-low",
};

const statusClass = {
  open: "status-open",
  "in-progress": "status-inprogress",
};

const statusLabel = {
  open: "Open",
  "in-progress": "In- Progress",
};

const TicketCard = ({ ticket, onAddToTask }) => {
  return (
    <div className="ticket-card" onClick={() => onAddToTask(ticket)}>
      <div className="ticket-card-header">
        <h3 className="ticket-title">{ticket.title}</h3>
        <span className={`ticket-status ${statusClass[ticket.status]}`}>
          <span className="status-dot"></span>
          {statusLabel[ticket.status]}
        </span>
      </div>
      <p className="ticket-description">{ticket.description}</p>
      <div className="ticket-footer">
        <span className={`ticket-priority ${priorityClass[ticket.priority]}`}>
          {ticket.priority.toUpperCase()} PRIORITY
        </span>
        <span className="ticket-id">#{ticket.id}</span>
        <span className="ticket-customer">{ticket.customer}</span>
        <span className="ticket-date">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          {ticket.createdAt}
        </span>
      </div>
    </div>
  );
};

export default TicketCard;
