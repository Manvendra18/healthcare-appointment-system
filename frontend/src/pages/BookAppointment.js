import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedTime, setSelectedTime] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  const doctors = [
    { id: 1, name: "Dr. Sharma", specialization: "Cardiologist" },
    { id: 2, name: "Dr. Mehta", specialization: "Dermatologist" },
    { id: 3, name: "Dr. Singh", specialization: "Neurologist" },
    { id: 4, name: "Dr. Kapoor", specialization: "Cardiologist" }
  ];

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  const selectedDoctor = doctors.find((doc) => doc.id === Number(id));

  // ✅ THIS IS THE IMPORTANT FUNCTION
  const handleConfirm = () => {
    if (!selectedTime) {
      alert("Please select a time slot first!");
      return;
    }

    // Create appointment object
    const appointment = {
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      specialization: selectedDoctor.specialization,
      time: selectedTime,
      date: new Date().toLocaleDateString()
    };

    // Get old data from localStorage
    const existingAppointments =
      JSON.parse(localStorage.getItem("appointments")) || [];

    // Add new appointment
    existingAppointments.push(appointment);

    // Save back to localStorage
    localStorage.setItem(
      "appointments",
      JSON.stringify(existingAppointments)
    );

    // Show success message
    setIsBooked(true);

    // Redirect after 2 seconds
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  if (!selectedDoctor) return <h2>Doctor not found!</h2>;

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      {isBooked ? (
        <div style={{ color: "green" }}>
          <h2>✅ Success!</h2>
          <p>
            Appointment confirmed with {selectedDoctor.name} at {selectedTime}.
          </p>
        </div>
      ) : (
        <div
          style={{
            maxWidth: "500px",
            margin: "0 auto",
            background: "white",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
          }}
        >
          <h2>Book {selectedDoctor.name}</h2>
          <p style={{ color: "gray" }}>
            {selectedDoctor.specialization}
          </p>

          <h4 style={{ marginTop: "20px" }}>Select a Time Slot:</h4>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px",
              margin: "20px 0"
            }}
          >
            {timeSlots.map((slot) => (
              <button
                key={slot}
                onClick={() => setSelectedTime(slot)}
                style={{
                  padding: "10px 15px",
                  borderRadius: "20px",
                  border: "1px solid #007bff",
                  cursor: "pointer",
                  backgroundColor:
                    selectedTime === slot ? "#007bff" : "white",
                  color:
                    selectedTime === slot ? "white" : "#007bff"
                }}
              >
                {slot}
              </button>
            ))}
          </div>

          <button
            onClick={handleConfirm}
            style={{
              width: "100%",
              padding: "12px",
              fontSize: "16px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Confirm Appointment{" "}
            {selectedTime && `for ${selectedTime}`}
          </button>
        </div>
      )}
    </div>
  );
}

export default BookAppointment;