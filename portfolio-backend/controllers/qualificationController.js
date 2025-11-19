import Qualification from "../models/qualificationModel.js";

// GET ALL qualifications for the logged-in user
export const getQualifications = async (req, res) => {
  try {
    const qualifications = await Qualification.find({ user: req.user._id });
    res.json(qualifications);
  } catch (error) {
    res.status(500).json({ message: "Failed to get qualifications" });
  }
};

// ADD qualification
export const addQualification = async (req, res) => {
  try {
    const { title, year } = req.body;

    const newQualification = await Qualification.create({
      title,
      year,
      user: req.user._id,
    });

    res.status(201).json(newQualification);
  } catch (error) {
    res.status(500).json({ message: "Failed to add qualification" });
  }
};

// UPDATE qualification
export const updateQualification = async (req, res) => {
  try {
    const { title, year } = req.body;

    const updated = await Qualification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },  // secure update
      { title, year },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Qualification not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update qualification" });
  }
};

// DELETE qualification
export const deleteQualification = async (req, res) => {
  try {
    await Qualification.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    res.json({ message: "Qualification removed" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete qualification" });
  }
};
