import supabase from '../config/supabaseClient.js';
import ContactMessage from '../models/ContactMessage.js';
import { sendContactEmail, sendReplyEmail } from '../utils/emailService.js';

export const getAllMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.getAll(supabase);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessageById = async (req, res) => {
  try {
    const message = await ContactMessage.getById(supabase, req.params.id);
    if (!message) return res.status(404).json({ message: 'Message not found' });
    await ContactMessage.markAsRead(supabase, req.params.id);
    const updated = await ContactMessage.getById(supabase, req.params.id);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields required' });
    }

    const contactMessage = await ContactMessage.create(supabase, {
      name,
      email,
      subject,
      message
    });

    // Send email notification
    await sendContactEmail(name, email, subject, message);

    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const replyToMessage = async (req, res) => {
  try {
    const { replyMessage } = req.body;
    const contactMessage = await ContactMessage.getById(supabase, req.params.id);

    if (!contactMessage) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Send reply email
    await sendReplyEmail(contactMessage.email, contactMessage.subject, replyMessage);

    await ContactMessage.addReply(supabase, req.params.id, replyMessage);

    res.json({ message: 'Reply sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    await ContactMessage.delete(supabase, req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUnreadMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.getUnread(supabase);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
