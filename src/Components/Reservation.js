import { useState } from "react";

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Reservation successful!");
    setFormData({ name: "", date: "", time: "", guests: "" });
  };

  return (
    <section className="reservation">
      <h2>Reserve a Table</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="guests"
          placeholder="Number of Guests"
          value={formData.guests}
          onChange={handleChange}
          required
        />

        <button type="submit">Book Now</button>
      </form>
    </section>
  );
};

export default Reservation;
