import { Request, Response } from "express";
import { transporter } from "../config/mailer";
import Contact from "../models/contact.model";

export const sendContactMessage = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const { firstName, lastName, email, phone, message } = req.body;

        if (!firstName || !lastName || !email || !phone || !message) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newContact = await Contact.create({
            firstName,
            lastName,
            email,
            phone,
            message
        });

        await transporter.sendMail({
            from: email,
            to: process.env.EMAIL_USER,
            subject: `New Contact from ${firstName} ${lastName}`,
            html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
        });

        return res.status(201).json({
            message: "Message saved and sent successfully",
            data: newContact
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};