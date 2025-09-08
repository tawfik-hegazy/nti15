const Contact = require("../models/contactus.model");
 

// to save and send messages 
const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newMessage = new Contact({ name, email, message }); // creating the contact data
    await newMessage.save(); // da el be3ml save for the contact data 

    res.status(201).json({
      success: true,
      message: "Message saved successfully", // when it's sent successfully 
      data: newMessage
    });
  } catch (err) {
    console.error("Error saving contact:", err);
    res.status(500).json({ success: false, message: "Server error" }); // error message
  }
};

module.exports = { sendMessage };
