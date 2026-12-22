import { useState } from "react";
import instance from "../axios";
function Contact() {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [success, setSuccess] = useState(false);
  function handleChange(e) {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await instance.post("/contact/add", contact);
      setSuccess("Thank you for Contacting us");
      setContact({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="contact-page">
      {success ? <h2>{success}</h2> : ""}
      <section>
        <form action="" onSubmit={handleSubmit}>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={contact.name}
            onChange={handleChange}
          />
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your Email"
            value={contact.email}
            onChange={handleChange}
          />
          <input
            type="number"
            id="phone"
            name="phone"
            placeholder="Enter your Phone"
            onChange={handleChange}
            value={contact.phone}
          />
          <textarea name="message" id="message" onChange={handleChange}>
            {contact.message}
          </textarea>
          <button type="submit">Submit</button>
        </form>
        <div id="map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3558.2869020968565!2d75.82420967489492!3d26.89438836087828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1797580270954!5m2!1sen!2sin"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </section>
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p>We are here to help you!</p>

        <div className="contact-details">
          <div className="contact-item">
            <i className="fa-solid fa-envelope"></i>
            <div>
              <h3>Email</h3>
              <p>support@ecommerce.com</p>
            </div>
          </div>

          <div className="contact-item">
            <i className="fa-solid fa-phone"></i>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-item">
            <i className="fa-solid fa-location-dot"></i>
            <div>
              <h3>Address</h3>
              <p>Jaipur, Rajasthan, India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
