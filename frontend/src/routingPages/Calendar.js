import React, { useEffect, useState } from 'react';
import Footer from "../footer";
import Header from "../header";
import Disclaimer from '../components/Disclaimer';
import { Calendar as C } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import CalendarAppointement from '../components/CalendarAppointement';


function Calendar() {
    const [date, setDate] = useState("Text");

    const test = () => {
        setDate("Date choosen: ");
    }
    return (
        <div>
            <Disclaimer />
            <Header />
            <C locale="en-US" onClickDay={test}/>
            <p>{date}</p>
            <br />
            <h3>Your appointments</h3>
            <CalendarAppointement/>
            <Footer />
        </div>
    );
}

export default Calendar;
