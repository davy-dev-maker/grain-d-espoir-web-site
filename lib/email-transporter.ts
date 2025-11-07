import nodemailer from "nodemailer";


export const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
  auth: {
    user: process.env.SMTP_TRANSPORT_USER,
    pass: process.env.SMTP_TRANSPORT_PASSWORD
  }
});
