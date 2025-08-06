import { getUserFromRequest } from "../../utils/auth";
import Expense from "../../models/Expense";
import dbConnect from "../../utils/dbConnect";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    await dbConnect();
    const user = await getUserFromRequest(req);
    const allExpense = await Expense.find({ userId: user.id }).sort({
      date: -1,
    });
    return res.status(200).json(allExpense);
  } catch (error) {
    return res.status(500).json({ message: "Server Error", error });
  }
}
