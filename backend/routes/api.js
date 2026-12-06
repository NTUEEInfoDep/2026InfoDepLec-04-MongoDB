import express from "express";
import { v4 as uuid } from "uuid";
import { getExpensesCollection } from "../db/expense.js";

const getAllExpense = async (_, res) => {
  try {
    const expenses = await getExpensesCollection()
      .find({}, { projection: { _id: 0 } })
      .toArray();
    return res.status(200).json(expenses);
  } catch (error) {
    console.error("Failed to load expenses:", error);
    return res.status(500).json({ error: "Failed to load expenses" });
  }
};

const createExpense = async (req, res) => {
  try {
    const { title, value } = req.body;
    const newExpense = {
      id: uuid(),
      title,
      value,
      updateDate: new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" }),
    };

    await getExpensesCollection().insertOne(newExpense);
    return res.status(201).json({ message: "OK" });
  } catch (error) {
    console.error("Failed to create expense:", error);
    return res.status(500).json({ error: "Failed to create expense" });
  }
};

const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, value } = req.body;
    const result = await getExpensesCollection().updateOne(
      { id },
      {
        $set: {
          title,
          value,
          updateDate: new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" }),
        },
      },
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Expense not found" });
    }

    return res.status(200).json({ message: "Expense updated successfully" });
  } catch (error) {
    console.error("Failed to update expense:", error);
    return res.status(500).json({ error: "Failed to update expense" });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const result = await getExpensesCollection().deleteOne({ id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Expense not found" });
    }

    return res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("Failed to delete expense:", error);
    return res.status(500).json({ error: "Failed to delete expense" });
  }
};

const router = express.Router();
router.get("/", getAllExpense);
router.post("/", createExpense);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;
