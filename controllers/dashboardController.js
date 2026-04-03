const Record = require("../models/Record");

exports.getSummary = async (req, res) => {
  try {
    const records = await Record.find();

    let income = 0;
    let expense = 0;

    records.forEach(r => {
      if (r.type === "income") {
        income += Number(r.amount) || 0;
      } else if (r.type === "expense") {
        expense += Number(r.amount) || 0;
      }
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense
    });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};