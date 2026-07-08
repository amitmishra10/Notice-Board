import type { NextApiRequest, NextApiResponse } from 'next';
import { getAllNotices, createNotice } from '../../controllers/noticeController';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  if (method === 'GET') {
    try {
      const data = await getAllNotices();
      return res.status(200).json(data);
    } catch (err: any) {
      return res.status(500).json({ error: err.message || 'Server Error' });
    }
  }

  if (method === 'POST') {
    try {
      const newNotice = await createNotice(req.body);
      return res.status(201).json(newNotice);
    } catch (err: any) {
      // Backend validation response status code 400 Bad Request
      return res.status(400).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  return res.status(405).end(`Method ${method} Not Allowed`);
}