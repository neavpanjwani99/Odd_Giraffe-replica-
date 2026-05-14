module.exports = function generateOrderId() {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `OG-${Date.now()}-${random}`;
};

