import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

// Allow React (on port 5173) to talk to this server (on port 5000)
app.use(cors());
app.use(express.json());

app.post("/api/send-email", async (req, res) => {
    console.log("Data received from frontend:", req.body);

    const { email, service, description } = req.body;

    // --- UPDATED TRANSPORTER CONFIGURATION ---
    // 1. Updated for your Custom SMTP (Mailhostbox)
    const transporter = nodemailer.createTransport({
        host: "us2.smtp.mailhostbox.com",
        port: 587,
        secure: false, // Use false for 587 (it will upgrade to TLS)
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    const mailOptions = {
        // IMPORTANT: Many providers REQUIRE this to be your login email
        from: process.env.EMAIL_USER,
        to: "arnoldsammy080@gmail.com", // Where the email is going
        replyTo: email, // This allows you to click "Reply" to the user's email
        subject: `New Consultation: ${Array.isArray(service) ? service[0] : 'Inquiry'}`,
        text: `From: ${email}\nServices: ${service}\nMessage: ${description}`,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent successfully:", info.response);
        res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
        console.error("DETAILED SERVER ERROR:", error);
        res.status(500).json({
            message: "Server failed to send email",
            error: error.message
        });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});