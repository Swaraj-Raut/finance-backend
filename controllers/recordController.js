const Record = require("../models/Record");

// Create
exports.createRecord = async (req, res) => {
  const record = await Record.create({
    ...req.body,
    user: req.user.id
  });
  res.json(record);
};

// Get All
exports.getRecords = async (req, res) => {
  const records = await Record.find();
  res.json(records);
};

// Update
exports.updateRecord = async (req, res) => {
  const record = await Record.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(record);
};

// Delete
exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};