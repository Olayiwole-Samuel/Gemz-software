import nodemailer from "nodemailer";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const { email, service, description } = req.body;

        if (!email || !description || !service || service.length === 0) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const selectedServices = service.join(", ");

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // send to yourself
            replyTo: email,
            subject: `New Consultation: ${service[0]}${service.length > 1 ? " + more" : ""}`,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2 style="color:#059669;">New Consultation Request</h2>

                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Services:</strong> ${selectedServices}</p>

                    <p><strong>Description:</strong></p>
                    <div style="background:#f3f4f6; padding:15px; border-radius:8px;">
                        ${description}
                    </div>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);

        return res.status(200).json({ message: "Email sent successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Failed to send email" });
    }
}