// Check if user is logged in by verifying token exists in localStorage
export const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

// Get current user from localStorage
export const getCurrentUser = () => {
  const userJSON = localStorage.getItem('user');
  return userJSON ? JSON.parse(userJSON) : null;
};

// Set user and token in localStorage after login/registration
export const setUserSession = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// Remove user and token from localStorage on logout
export const removeUserSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Check if user is admin
export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role === 'admin';
};

// Format price to currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

// Order status mapping to display text
export const orderStatusMap = {
  'pending': 'Pending',
  'preparing': 'Preparing',
  'on_the_way': 'On the way',
  'delivered': 'Delivered',
  'cancelled': 'Cancelled'
};