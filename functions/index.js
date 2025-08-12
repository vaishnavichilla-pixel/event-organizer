const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

// 🔐 Secure config values (set via: firebase functions:config:set gmail.email="..." gmail.password="...")
const gmailConfig = functions.config().gmail;
const gmailEmail = gmailConfig.email;
const gmailPassword = gmailConfig.password;


// 💌 Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: gmailEmail,
    pass: gmailPassword,
  },
});

// 📤 Cloud Function to send confirmation email
exports.sendConfirmationEmail =
functions.https.onCall(async (data, context) => {
  const {to, subject, text} = data;

  const mailOptions = {
    from: `Event Organizer <${gmailEmail}>`,
    to,
    subject,
    text,
  };

  try {
    await transporter.sendMail(mailOptions);
    return {success: true, message: "Email sent successfully!"};
  } catch (error) {
    console.error("Error sending email:", error);
    return {success: false, message: error.toString()};
  }
});
