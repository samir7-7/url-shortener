import { Counter } from "../models/counter.models.js";

const createShortUrl = (num) => {
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  if (num === 0) return "0";

  let result = "";

  while (num > 0) {
    result = chars[num % 62] + result;
    num = Math.floor(num / 62);
  }

  return result;
};

const getNextSequence = async () => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "url_counter" },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
    },
  );

  return counter.seq;
};

export { createShortUrl, getNextSequence };
