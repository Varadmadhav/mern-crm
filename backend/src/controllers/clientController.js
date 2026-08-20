import { Client } from '../models/Client.js';
import { User } from '../models/User.js';
import { hashPassword } from '../utils/password.js';

// Get all clients
export const getClients = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;

    const clients = await Client.find(query);
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create a client
export const createClient = async (req, res) => {
  try {
    const newClient = new Client(req.body);
    const savedClient = await newClient.save();

    // Auto-create User login record if it doesn't exist
    const userExists = await User.findOne({ email: savedClient.email });
    if (!userExists) {
      const defaultPassword = await hashPassword('Client@123');
      await User.create({
        name: savedClient.contactPerson,
        email: savedClient.email,
        phone: savedClient.phone,
        userType: 'client',
        role: 'client',
        status: savedClient.status,
        password: defaultPassword
      });
    }

    res.status(201).json(savedClient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a client
export const updateClient = async (req, res) => {
  try {
    const originalClient = await Client.findById(req.params.id);
    const updatedClient = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (updatedClient && originalClient) {
      await User.findOneAndUpdate(
        { email: originalClient.email },
        {
          name: updatedClient.contactPerson,
          email: updatedClient.email,
          phone: updatedClient.phone,
          status: updatedClient.status
        }
      );
    }

    res.status(200).json(updatedClient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a client
export const deleteClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (client) {
      await User.deleteOne({ email: client.email });
    }
    await Client.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
