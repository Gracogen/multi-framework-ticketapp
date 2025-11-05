import React, { useState } from "react";
import { useTickets } from "../../context/TicketContext";
import TicketForm from "./TicketForm";
import TicketCard from "./TicketCard";

export default function TicketManagement() {
  const { tickets, deleteTicket } = useTickets();
  const [editing, setEditing] = useState(null);

  function handleEdit(ticket) {
    setEditing(ticket);
  }

  function handleDelete(ticket) {
    if (!confirm("Delete this ticket? This action cannot be undone.")) return;
    deleteTicket(ticket.id);
    window.__showToast?.("Ticket deleted", "success");
  }

  return (
    <section className="tickets-page">
      <div className="grid two-col">
        <div>
          <TicketForm editing={editing} onDone={() => setEditing(null)} />
        </div>
        <div>
          <h3>All tickets</h3>
          <div className="ticket-list">
            {tickets.length === 0 && <p>No tickets yet.</p>}
            {tickets.map((t) => (
              <TicketCard key={t.id} ticket={t} onEdit={() => handleEdit(t)} onDelete={() => handleDelete(t)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
