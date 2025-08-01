import Deal from '../models/deals.model.js';

// Function to create a new deal
export const createDeal = async (req, res) => {
  try {
    const newDeal = new Deal(req.body);
    await newDeal.save();
    res.status(201).json(newDeal);
  } catch (error) {
    res.status(500).json({ message: 'Error creating deal', error });
  }
};

// Function to get all deals
export const getDeals = async (req, res) => {
  try {
    const deals = await Deal.find();
    res.status(200).json(deals);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching deals', error });
  }
};

// Function to update a deal by ID
export const updateDeal = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedDeal = await Deal.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedDeal) { 
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.status(200).json(updatedDeal);
  } catch (error) {
    res.status(500).json({ message: 'Error updating deal', error });
  }
};

// Function to delete a deal by ID
export const deleteDeal = async (req, res) => {   
  const { id } = req.params;
  try {
    const deletedDeal = await Deal.findByIdAndDelete(id);
    if (!deletedDeal) {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.status(200).json({ message: 'Deal deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting deal', error });
  }
};

// Function to get a deal by ID
export const getDealById = async (req, res) => {
  const { id } = req.params;
  try {
    const deal = await Deal.findById(id);
    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }
    res.status(200).json(deal);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching deal', error });
  }
};
