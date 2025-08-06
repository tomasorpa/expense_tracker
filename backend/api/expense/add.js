import { getUserFromRequest } from "../../utils/auth";
import Expense from "../../models/Expense";
import dbConnect from "../../utils/dbConnect";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    await dbConnect();
    const user = await getUserFromRequest(req);
    const { icon, category, date, amount } = req.body;

    if (!category || !date || !amount) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newExpense = new Expense({
      userId: user.id,
      icon,
      category,
      date,
      amount,
    });

    await newExpense.save();
    return res.status(200).json(newExpense);
  } catch (error) {
    return res.status(500).json({ message: "Server Error", error });
  }
}
