// controllers/serviceController.js
import Service from "../models/Service.js";

// ✅ Add Service
export const addService = async (req, res) => {
  try {
    const { title, description } = req.body;
    const newService = new Service({ title, description });
    await newService.save();
    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// ✅ Get All Services
export const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
