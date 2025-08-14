import Medicine from "../models/Medicine.js";

export const createMedicine = async (req, res, next) => {
  try {
    const body = req.body;
    const med = await Medicine.create({ ...body, user: req.user._id });
    res.json(med);
  } catch (err) {
    next(err);
  }
};

export const getMedicines = async (req, res, next) => {
  try {
    const meds = await Medicine.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(meds);
  } catch (err) {
    next(err);
  }
};

export const getMedicineById = async (req, res, next) => {
  try {
    const med = await Medicine.findOne({ _id: req.params.id, user: req.user._id });
    if (!med) return res.status(404).json({ message: "Not found" });
    res.json(med);
  } catch (err) {
    next(err);
  }
};

export const updateMedicine = async (req, res, next) => {
  try {
    const updated = await Medicine.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteMedicine = async (req, res, next) => {
  try {
    await Medicine.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
