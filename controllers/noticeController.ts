import { prisma } from '../utils/prisma';

// 1. BACKEND VALIDATION HELPER
const validateNoticeData = (title: string, body: string, category: string, priority: string) => {
  if (!title || !body || !category || !priority) {
    return 'All fields (title, body, category, priority) are strictly required.';
  }
  if (title.length > 100) {
    return 'Title is too long. Maximum 100 characters allowed.';
  }
  if (body.length > 1000) {
    return 'Body cannot exceed 1000 characters.';
  }
  const allowedCategories = ['EXAM', 'EVENT', 'ACADEMIC', 'GENERAL'];
  const allowedPriorities = ['URGENT', 'NORMAL'];
  
  if (!allowedCategories.includes(category)) return 'Invalid category selected.';
  if (!allowedPriorities.includes(priority)) return 'Invalid priority level.';
  
  return null; 
};

// 2. CONTROLLER METHODS
export const getAllNotices = async () => {
  return await prisma.notice.findMany({
    orderBy: [
      { priority: 'desc' }, 
      { publishDate: 'desc' }
    ]
  });
};

export const createNotice = async (bodyData: any) => {
  const { title, body, category, priority } = bodyData;
  
  // Trigger backend validation
  const validationError = validateNoticeData(title, body, category, priority);
  if (validationError) throw new Error(validationError);

  return await prisma.notice.create({
    data: { title, body, category, priority }
  });
};

export const updateNotice = async (id: number, bodyData: any) => {
  const { title, body, category, priority } = bodyData;
  
  const validationError = validateNoticeData(title, body, category, priority);
  if (validationError) throw new Error(validationError);

  return await prisma.notice.update({
    where: { id },
    data: { title, body, category, priority }
  });
};

export const deleteNotice = async (id: number) => {
  return await prisma.notice.delete({
    where: { id }
  });
};