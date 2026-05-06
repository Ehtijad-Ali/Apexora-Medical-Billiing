import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import { Resend } from "resend";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Route for Enrollment
  app.post("/api/enroll", async (req, res) => {
    const { name, email, phone, course, message } = req.body;

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return res.status(500).json({ error: "Email service not configured" });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    try {
      const { data, error } = await resend.emails.send({
        from: "Apexora Enrollment <onboarding@resend.dev>",
        to: ["ehtyalee1919@gmail.com"],
        subject: `New Enrollment: ${name} - ${course}`,
        html: `
          <h2>New Course Enrollment Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Course:</strong> ${course}</p>
          <p><strong>Message:</strong> ${message || "No message provided"}</p>
          <hr />
          <p>This email was sent from the Apexora website enrollment form.</p>
        `,
      });

      if (error) {
        return res.status(400).json({ error: error.message || "Failed to submit enrollment. Please try again." });
      }

      res.status(200).json({ message: "Enrollment submitted successfully", data });
    } catch (err) {
      console.error("Enrollment Error:", err);
      res.status(500).json({ error: err instanceof Error ? err.message : "Internal server error" });
    }
  });

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    const { name, org, email, phone, specialty, message } = req.body;

    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({ error: "Email service not configured" });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    try {
      const { data, error } = await resend.emails.send({
        from: "Apexora Contact <onboarding@resend.dev>",
        to: ["ehtyalee1919@gmail.com"],
        replyTo: email,
        subject: `Consultation Request: ${name} from ${org}`,
        html: `
          <h2>New Consultation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Organization:</strong> ${org}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Specialty:</strong> ${specialty}</p>
          <p><strong>Message:</strong> ${message || "No message provided"}</p>
          <hr />
          <p>This email was sent from the Apexora website contact form.</p>
        `,
      });

      if (error) {
        return res.status(400).json({ error: error.message || "Failed to send message. Please try again." });
      }

      res.status(200).json({ message: "Message sent successfully", data });
    } catch (err) {
      console.error("Resend Error:", err);
      res.status(500).json({ error: err instanceof Error ? err.message : "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
