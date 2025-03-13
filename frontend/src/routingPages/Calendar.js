import React, { useState } from "react";
import Footer from "../footer";
import Header from "../header";
import Disclaimer from "../components/Disclaimer";
import { Calendar as C } from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./Calendar.css";
import CalendarAppointment from "../components/CalendarAppointment";

function Calendar() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    time: "",
  });

  const clickedOnDate = (date) => {
    setSelectedDate(date);
    setFormData({ title: "", description: "", time: ""});
  };

  const inputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const save = () => {
    if (formData.title && formData.description && formData.time) {
      setAppointments([...appointments, { date: selectedDate, ...formData }]);
      setSelectedDate(null);
    }
  };

  return (
    <div className="calendarContainer">
      <Disclaimer />
      <Header />
      <h2>Create an appointment</h2>
      <div className="newCalendarApp">
        <C onClickDay={clickedOnDate} />
        {selectedDate && (
          <div className="selectedDateContainer">
            <h4>New appointment on {selectedDate.toDateString()}</h4>
            <input name="title" placeholder="Title" onChange={inputChange} />
            <input name="description" placeholder="Description" onChange={inputChange} />
            <input name="time" placeholder="Time" type="time" onChange={inputChange} />
            <div className="calendarButtons">
            <button className="calendarSaveButton" onClick={save}>Save</button>
            <button className="calendarCancelButton" onClick={() => setSelectedDate(null)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
      <h3>Your appointments</h3>
      <CalendarAppointment appointments={appointments} />
      <Footer />
    </div>
  );
}

export default Calendar;
