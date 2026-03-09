import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Format phone number to international format
export const formatPhoneNumber = (phone) => {
  let cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.substring(1);
  } else if (cleaned.startsWith('7')) {
    cleaned = '254' + cleaned;
  } else if (phone.startsWith('+254')) {
    cleaned = '254' + cleaned.substring(4);
  }
  
  return cleaned;
};

// Validate phone number
export const validatePhoneNumber = (phone) => {
  const formatted = formatPhoneNumber(phone);
  return formatted.length === 12 && formatted.startsWith('254');
};

// Initiate STK Push via backend
export const initiateSTKPush = async (phoneNumber, amount, accountReference) => {
  try {
    const formattedPhone = formatPhoneNumber(phoneNumber);
    
    const response = await axios.post(`${API_BASE_URL}/mpesa/stkpush`, {
      phoneNumber: formattedPhone,
      amount: Math.round(amount),
      accountReference: accountReference || 'ThreadLink'
    });

    return response.data;
  } catch (error) {
    console.error('STK Push Error:', error.response?.data || error.message);
    throw error;
  }
};
