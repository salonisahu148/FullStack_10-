import React from 'react';

function CourseCard() {

    const courseImage = "course.jpg";
    const isEnrollmentClosed = false;
    const availableSeats = 15;

    return (
        <div>
            <h2>RICR Course Availability</h2>

            <img src={courseImage} alt="Course Image" />

            <button disabled={isEnrollmentClosed}>
                Enroll Now
            </button>

            <p>
                {availableSeats > 0
                    ? "Seats Available"
                    : "Enrollment Full"}
            </p>

        </div>
    );
}

export default CourseCard;