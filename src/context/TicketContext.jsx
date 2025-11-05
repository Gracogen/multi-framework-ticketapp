import React, { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const TICKETS_KEY = "ticketapp_tickets";

const TicketContext = createContext();

export function useTickets() {
  return useContext(TicketContext);
}

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(TICKETS_KEY);
    if (raw) {
      try {
        setTickets(JSON.parse(raw));
      } catch {
        setTickets([]);
      }
    } else {
      // seed sample tickets for demo
      const seed = [
        {
          id: uuidv4(),
          title: "Sample: Unable to login",
          description: "User cannot log into account.",
          status: "open",
          priority: "medium",
          createdAt: Date.now(),
        },
        {
          id: uuidv4(),
          title: "Bug: Button broken",
          description: "Submit button not working on form",
          status: "in_progress",
          priority: "high",
          createdAt: Date.now(),
        },
        {
          id: uuidv4(),
          title: "Feature request: Dark Mode",
          description: "Add dark theme toggle",
          status: "closed",
          priority: "low",
          createdAt: Date.now(),
        },
      ];
      setTickets(seed);
      localStorage.setItem(TICKETS_KEY, JSON.stringify(seed));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
  }, [tickets]);

  function createTicket(data) {
    const ticket = { ...data, id: uuidv4(), createdAt: Date.now() };
    setTickets((s) => [ticket, ...s]);
    return ticket;
  }

  function updateTicket(id, updates) {
    let found = false;
    setTickets((s) =>
      s.map((t) => {
        if (t.id === id) {
          found = true;
          return { ...t, ...updates, updatedAt: Date.now() };
        }
        return t;
      })
    );
    return found;
  }

  function deleteTicket(id) {
    setTickets((s) => s.filter((t) => t.id !== id));
  }

  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    in_progress: tickets.filter((t) => t.status === "in_progress").length,
    closed: tickets.filter((t) => t.status === "closed").length,
  };

  return (
    <TicketContext.Provider
      value={{ tickets, createTicket, updateTicket, deleteTicket, stats }}
    >
      {children}
    </TicketContext.Provider>
  );
}
