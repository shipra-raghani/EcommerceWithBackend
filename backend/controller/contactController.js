import contact from "../model/contact.js";
export async function createContact(req, res) {
  try {
    const { name, email, message, phone } = req.body;

    const contactData = new contact({
      name,
      email,
      message,
      phone,
    });
    const addedContact = await contactData.save();
    res.json({
      message: "Data Saved successfully",
      success: true,
      addedContact,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
