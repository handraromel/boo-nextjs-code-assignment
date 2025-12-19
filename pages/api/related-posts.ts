import type { NextApiRequest, NextApiResponse } from "next";
import relatedPosts from "../../data/relatedPosts.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    res.status(200).json(relatedPosts);
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
