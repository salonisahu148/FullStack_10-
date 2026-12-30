import React from 'react';

function StudentMarks() {

    const studentName = "Amit";

    const subject1 = 80;
    const subject2 = 75;
    const subject3 = 90;

    return (
        <div>
            <h2>Student Name: {studentName}</h2>

            <p>Subject 1 Marks: {subject1}</p>
            <p>Subject 2 Marks: {subject2}</p>
            <p>Subject 3 Marks: {subject3}</p>

            <p>Total Marks: {subject1 + subject2 + subject3}</p>
        </div>
    );
}

export default StudentMarks;