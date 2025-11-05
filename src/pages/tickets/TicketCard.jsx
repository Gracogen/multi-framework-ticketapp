import React from "react";

export default function TicketCard({ ticket, onEdit, onDelete }) {
    const statusClass = {
        open: "tag-open",
        in_progress: "tag-progress",
        closed: "tag-closed",
    }[ticket.status];

    return (
        <article className="card ticket-card" aria-labelledby={`t-${ticket.id}`}>
            <div className="ticket-header">
                <h4 id={`t-${ticket.id}`}>{ticket.title}</h4>
                {/* <span className={`tag ${statusClass}`}>{ticket.status}</span> */}
                <span className={`tag ${ticket.status === "open" ? "tag-open" :
                        ticket.status === "in_progress" ? "tag-progress" :
                            "tag-closed"
                    }`}>{ticket.status}</span>

            </div>

            <p className="muted">{ticket.description}</p>

            <div className="ticket-meta">
                <small>Priority: {ticket.priority}</small>
                <div className="ticket-actions">
                    <button className="btn btn-sm" onClick={onEdit}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={onDelete}>Delete</button>
                </div>
            </div>
        </article>
    );
}
