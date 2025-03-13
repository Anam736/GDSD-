import React from "react";
import "../styles/CalendarAppointment.css";

const CalendarAppointment = ({ appointments }) => {
  return (
    <div className="appointment-list">
      {appointments.length > 0 ? (
        appointments.map((appointment, index) => (
          <div key={index} className="appointment-card">
            <div className="appointment-info">
              <h4>{appointment.date.toDateString()}</h4>
              <p>
                <strong>Title:</strong> {appointment.title}
              </p>
              <p>
                <strong>Description:</strong> {appointment.description}
              </p>
              <p>
                <strong>Time:</strong> {appointment.time}
              </p>
            </div>
          </div>
        ))
      ) : (
        <p>You made no appointments yet.</p>
      )}
    </div>
  );
};

export default CalendarAppointment;
