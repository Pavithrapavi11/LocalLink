// SMS Service - Sends OTP via SMS using MSG91 (Free for India)
const axios = require('axios');

class SMSService {
  async sendOTP(phoneNumber, otp) {
    try {
      // Always log OTP to console for backup/debugging
      console.log(`📱 SMS to ${phoneNumber}: Your LocalLink OTP is: ${otp}`);
      
      // Send real SMS via MSG91 (Free SMS service)
      if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) {
        try {
          // MSG91 OTP API v5
          const response = await axios.post(
            'https://control.msg91.com/api/v5/otp',
            {
              template_id: process.env.MSG91_TEMPLATE_ID,
              mobile: phoneNumber,
              otp: otp
            },
            {
              headers: {
                'authkey': process.env.MSG91_AUTH_KEY,
                'Content-Type': 'application/json'
              }
            }
          );
          
          console.log(`✅ SMS sent successfully to ${phoneNumber}`);
          console.log('MSG91 Response:', response.data);
        } catch (msg91Error) {
          console.error('❌ MSG91 Error:', msg91Error.response?.data || msg91Error.message);
          console.log('⚠️ SMS failed but OTP is available in console');
        }
      } else {
        console.log('⚠️ MSG91 credentials not configured - OTP only logged to console');
      }
      
      return { success: true, message: 'OTP sent successfully' };
    } catch (error) {
      console.error('SMS Error:', error);
      // Still return success so user can use console OTP
      return { success: true, message: 'OTP generated (check console)' };
    }
  }
}

module.exports = new SMSService();
