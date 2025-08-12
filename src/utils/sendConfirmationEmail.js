import emailjs from "emailjs-com";

export const sendConfirmationEmail = async ({
  to_email,
  student_name,
  event_name,
  event_date,
  event_time,
  event_location,
  club_name,
}) => {
  const serviceId = "your_service_id";      // 🔁 Replace with yours
  const templateId = "your_template_id";    // 🔁 Replace with yours
  const publicKey = "your_public_key";      // 🔁 Replace with yours

  const templateParams = {
    to_email,
    student_name,
    event_name,
    event_date,
    event_time,
    event_location,
    club_name,
  };

  try {
    const result = await emailjs.send(serviceId, templateId, templateParams, publicKey);
    console.log("📧 Email sent successfully:", result.text);
  } catch (error) {
    console.error("❌ Failed to send email:", error);
    throw error;
  }
};
