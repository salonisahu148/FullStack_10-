import React from 'react';

function CourseFee() {

    const courseName = "Web Development";
    const courseFee = 5000;
    const numberOfStudents = 4;

    return (
        <div>
            <h2>Course Name: {courseName}</h2>

            <p>Course Fee: {courseFee}</p>

            <p>Number of Students: {numberOfStudents}</p>

            <p>Total Fee: {courseFee * numberOfStudents}</p>
        </div>
    );
}

export default CourseFee;