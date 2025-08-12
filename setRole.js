const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json"); // Make sure this file is correct and escaped properly

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// 🎓 Student UID and role
const studentUID = "4jHYuSwEqygai4fusHP48tBJXhC2"; // Replace this with actual student UID
const studentRole = "student";

// 🧑‍💼 Organizer UID and role
const organizerUID = "TNAp5ZNnppgtnTFqelN7EdnXsf52"; // You already gave this
const organizerRole = "organiser";

// 💾 Function to assign role
const assignRole = (uid, role) => {
  admin
    .auth()
    .setCustomUserClaims(uid, { role })
    .then(() => {
      console.log(`✅ Role '${role}' assigned to UID: ${uid}`);
    })
    .catch((error) => {
      console.error(`❌ Error assigning role to UID ${uid}:`, error);
    });
};

// ✨ Assign both roles
assignRole(studentUID, studentRole);
assignRole(organizerUID, organizerRole);
