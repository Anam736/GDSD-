import React, { useState, useEffect } from "react";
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
  const [userId, setUserId] = useState(null);
  const [username, setUsername] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    time: "",
  });

  useEffect(() => {
    const currentUsername = sessionStorage.getItem("username");
    if (currentUsername) {
      setUsername(currentUsername);
    }
  }, []);

  useEffect(() => {
    if (username) {
      fetch(`/api/users/get?username=${username}`)
        .then((response) => response.json())
        .then((data) => {
          if (data.id) {
            setUserId(data.id);
            sessionStorage.setItem("userId", data.id);
          }
        })
        .catch((error) => console.error("Error fetching user:", error));
    }
  }, [username]);

  useEffect(() => {
    if (userId) {
      fetch(`/api/calendar/user/${userId}`)
        .then((response) => response.json())
        .then((data) => setAppointments(data))
        .catch((error) => console.error("Error fetching calendar events:", error));
    }
  }, [userId]);

  const clickedOnDate = (date) => {
    setSelectedDate(date);
    setFormData({ title: "", description: "", time: "" });
  };

  const inputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const save = () => {
    if (formData.title && formData.description && formData.time) {
      setErrorMessage("");
      const newCalendarEvent = {
        userId,
        title: formData.title,
        description: formData.description,
        dateTime: `${selectedDate.toISOString().split("T")[0]}T${formData.time}:00`,
      };

      fetch("/api/calendar/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCalendarEvent),
      })
        .then((response) => response.json())
        .then((data) => {
          setAppointments([...appointments, data]);
          setSelectedDate(null);
        })
        .catch((error) => console.error("Error saving calendar event:", error));
    } else {
      setErrorMessage("Please fill out all fields!");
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
            {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
            <div className="calendarButtons">
              <button className="calendarSaveButton" onClick={save}>Save</button>
              <button className="calendarCancelButton" onClick={() => { setSelectedDate(null); setErrorMessage(""); }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
      <h3>Your appointments</h3>
      <CalendarAppointment appointments={appointments} setAppointments={setAppointments} />
      <Footer />
    </div>
  );
}

export default Calendar;