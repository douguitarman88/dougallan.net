export const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  // Uncomment the line below if your DB stores date-only strings (YYYY-MM-DD) and dates appear 1 day off:
  timeZone: 'UTC',
});