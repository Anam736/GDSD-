import React from "react";
import "../styles/CalendarAppointment.css";

const CalendarAppointment = ({ appointments, setAppointments }) => {
  const deleteAppointment = (id) => {
    fetch(`/api/calendar/delete/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (response.ok) {
          setAppointments((prevAppointments) =>
            prevAppointments.filter((appointment) => appointment.id !== id)
          );
        }
      })
      .catch((error) => console.error("Error deleting calendar event:", error));
  };

  return (
    <div className="appointment-list">
      {appointments.length > 0 ? (
        appointments.map((appointment) => {
          if (!appointment.dateTime) return null;

          const date = new Date(
            new Date(appointment.dateTime).setDate(
              new Date(appointment.dateTime).getDate() + 1
            )
          );

          const dateTime = date
            .toISOString()
            .replace(/T/, " ")
            .replace(/\..+/, "")
            .slice(0, -3);

          return (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-info">
                <p>
                  <strong>Title:</strong> {appointment.title}
                </p>
                <p>
                  <strong>Description:</strong> {appointment.description}
                </p>
                <p>
                  <strong>Date:</strong> {dateTime}
                </p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="bi bi-trash"
                viewBox="0 0 16 16"
                onClick={() => deleteAppointment(appointment.id)}
                style={{ cursor: "pointer" }}
              >
                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
              </svg>
            </div>
          );
        })
      ) : (
        <p>You made no appointments yet.</p>
      )}
    </div>
  );
};

export default CalendarAppointment;
