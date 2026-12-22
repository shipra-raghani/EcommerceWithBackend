import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required and must be unique"],
    unique: true,
  },
  message: {
    type: String,
    required: [true, "Message is required"],
  },
  phone: {
    type: Number,
    required: [true, "Phone number is required"],
  },
});
const contact = mongoose.model("Contact", contactSchema);
export default contact;
