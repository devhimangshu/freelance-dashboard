
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (ms: number) => {
  return new Date(ms).toLocaleDateString();
};

export const getDaysRemaining = (endMs: number) => {
  const diff = endMs - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const getStartOfMonth = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1).getTime();
};
