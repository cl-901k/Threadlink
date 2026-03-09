// M-Pesa utility functions for ThreadLink

// Simulate M-Pesa STK Push (will be replaced with actual API calls)
export const initiateSTKPush = async (phoneNumber, amount, accountReference) => {
  try {
    // Format phone number (remove 0 or +254, ensure 254...)
    const formattedPhone = formatPhoneNumber(phoneNumber);
    
    // This is a simulation - replace with actual API call
    console.log('Initiating M-Pesa payment:', {
      phone: formattedPhone,
      amount,
      reference: accountReference
    });

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Return simulated success response
    return {
      success: true,
      message: 'STK Push sent successfully. Please check your phone and enter PIN.',
      data: {
        MerchantRequestID: 'SIM-' + Date.now(),
        CheckoutRequestID: 'CKQ-' + Math.random().toString(36).substring(7),
        ResponseCode: '0',
        ResponseDescription: 'Success. Request accepted for processing',
        CustomerMessage: 'Success. Request accepted for processing'
      }
    };
  } catch (error) {
    console.error('M-Pesa payment error:', error);
    throw error;
  }
};

// Check transaction status
export const checkTransactionStatus = async (checkoutRequestID) => {
  try {
    // Simulate status check
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      data: {
        ResultCode: '0',
        ResultDesc: 'The service request is processed successfully.',
        Amount: '100',
        MpesaReceiptNumber: 'MPS' + Math.random().toString(36).substring(7).toUpperCase(),
        TransactionDate: new Date().toISOString(),
        PhoneNumber: '254712345678'
      }
    };
  } catch (error) {
    console.error('Status check error:', error);
    throw error;
  }
};

// Format phone number to international format
export const formatPhoneNumber = (phone) => {
  // Remove any non-digit characters
  let cleaned = phone.replace(/\D/g, '');
  
  // If starts with 0, replace with 254
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.substring(1);
  }
  // If starts with 7, add 254
  else if (cleaned.startsWith('7')) {
    cleaned = '254' + cleaned;
  }
  // If starts with 254, keep as is
  else if (cleaned.startsWith('254')) {
    // already correct
  }
  // If starts with +254, remove +
  else if (phone.startsWith('+254')) {
    cleaned = '254' + cleaned.substring(4);
  }
  
  return cleaned;
};

// Validate phone number
export const validatePhoneNumber = (phone) => {
  const formatted = formatPhoneNumber(phone);
  // Kenyan phone numbers should be 12 digits (254 + 9 digits)
  return formatted.length === 12 && formatted.startsWith('254');
};

// Simulate B2C (Business to Customer) payment
export const sendB2CPayment = async (phoneNumber, amount, remarks) => {
  try {
    const formattedPhone = formatPhoneNumber(phoneNumber);
    
    console.log('Sending B2C payment:', {
      phone: formattedPhone,
      amount,
      remarks
    });

    await new Promise(resolve => setTimeout(resolve, 2000));

    return {
      success: true,
      message: 'Payment sent successfully',
      data: {
        ConversationID: 'CONV-' + Date.now(),
        OriginatorConversationID: 'ORIG-' + Math.random().toString(36).substring(7),
        ResponseCode: '0',
        ResponseDescription: 'Accept the service request successfully.'
      }
    };
  } catch (error) {
    console.error('B2C payment error:', error);
    throw error;
  }
};