import React, { useEffect, useState } from "react";
import { useTickets } from "../../context/TicketContext";

const STATUS_VALUES = ["open", "in_progress", "closed"];

export default function TicketForm({ editing, onDone }) {
  const { createTicket, updateTicket } = useTickets();
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "open",
    priority: "medium",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) setForm(editing);
    else setForm({ title: "", description: "", status: "open", priority: "medium" });
  }, [editing]);

  function validate() {
    const e = {};
    if (!form.title || form.title.trim() === "") e.title = "Title is required.";
    if (!form.status || !STATUS_VALUES.includes(form.status)) e.status = `Status must be one of: ${STATUS_VALUES.join(", ")}`;
    if (form.description && form.description.length > 1000) e.description = "Description too long (max 1000 chars).";
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    if (editing) {
      const ok = updateTicket(editing.id, form);
      if (ok) {
        window.__showToast?.("Ticket updated", "success");
        onDone?.();
      } else {
        window.__showToast?.("Failed to update ticket", "error");
      }
    } else {
      createTicket(form);
      window.__showToast?.("Ticket created", "success");
      setForm({ title: "", description: "", status: "open", priority: "medium" });
    }
  }

  return (
    <div className="card">
      <h3>{editing ? "Edit Ticket" : "Create Ticket"}</h3>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Title *
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          {errors.title && <div className="field-error">{errors.title}</div>}
        </label>

        <label>
          Status *
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            {STATUS_VALUES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <div className="field-error">{errors.status}</div>}
        </label>

        <label>
          Priority
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
        </label>

        <label>
          Description
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={5} />
          {errors.description && <div className="field-error">{errors.description}</div>}
        </label>

        <div className="form-actions">
          <button className="btn" type="submit">{editing ? "Update" : "Create"}</button>
          {editing && <button type="button" className="btn btn-ghost" onClick={() => onDone?.()}>Cancel</button>}
        </div>
      </form>
    </div>
  );
}
