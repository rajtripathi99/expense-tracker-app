// Currency and date formatters — PRD Section 4.3

/**
 * Format a number as Indian Rupees (₹).
 * E.g. 1240 → "₹1,240"
 */
export const formatCurrency = (amount: number): string => {
  return '₹' + amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

/**
 * Format an ISO date string to a readable format.
 * E.g. "2025-06-21" → "June 21, 2025"
 */
export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Format an ISO date string to a short section header.
 * E.g. "2025-06-21" → "JUNE 21, 2025"
 */
export const formatDateHeader = (isoDate: string): string => {
  return formatDate(isoDate).toUpperCase();
};

/**
 * Get today's date in ISO format: "YYYY-MM-DD" (local timezone)
 */
export const getToday = (): string => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Get the current month prefix: "YYYY-MM" (local timezone)
 */
export const getMonthPrefix = (): string => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

/**
 * Get a friendly relative label for a date.
 * Returns "Today" / "Yesterday" or the formatted date.
 */
export const getRelativeDate = (isoDate: string): string => {
  const today = getToday();
  if (isoDate === today) return 'Today';

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  if (isoDate === yesterdayStr) return 'Yesterday';

  return formatDate(isoDate);
};
