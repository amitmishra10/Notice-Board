import type { NextApiRequest, NextApiResponse } from 'next';
import { updateNotice, deleteNotice } from '../../../controllers/noticeController';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const id = parseInt(req.query.id as string);

  if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID format' });

  if (method === 'PUT') {
    try {
      const updated = await updateNotice(id, req.body);
      return res.status(200).json(updated);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  if (method === 'DELETE') {
    try {
      await deleteNotice(id);
      return res.status(200).json({ success: true, message: 'Notice removed successfully' });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  }

  res.setHeader('Allow', ['PUT', 'DELETE']);
  return res.status(405).end(`Method ${method} Not Allowed`);
}