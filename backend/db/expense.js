import { MongoClient } from "mongodb";

const initialExpenses = [
  {
    id: "69862077-f127-45a0-9cb2-39fa73592aca",
    title: "expense 1",
    value: 100,
    updateDate: "2026/9/13 下午11:00:51",
  },
  {
    id: "69862077-f127-45a0-9cb2-39fa4359facb",
    title: "expense 2",
    value: 200,
    updateDate: "2026/9/15 上午12:13:03",
  },
];

let client;
let expensesCollection;

export async function connectToDatabase() {
  client ??= new MongoClient(process.env.MONGO_URL ?? "mongodb://127.0.0.1:27017");
  await client.connect();

  const database = client.db(process.env.MONGO_DATABASE ?? "expense_tracker");
  await database.command({ ping: 1 });
  expensesCollection = database.collection("expenses");

  if (await expensesCollection.countDocuments() === 0) {
    await expensesCollection.insertMany(initialExpenses);
  }

  return expensesCollection;
}

export function getExpensesCollection() {
  if (!expensesCollection) {
    throw new Error("MongoDB has not been connected");
  }
  return expensesCollection;
}
