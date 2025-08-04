import axios from 'axios';

const API_URL = 'http://localhost:5005';

async function testContactSubmission() {
  console.log('Testing Contact Form Submission...\n');

  try {
    // Test 1: Submit a contact message
    console.log('1. Submitting contact message...');
    const contactData = {
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Test Message',
      message: 'This is a test message to verify contact form functionality.'
    };

    const submitResponse = await axios.post(`${API_URL}/api/contact/submit`, contactData);
    console.log('✅ Contact message submitted successfully:', submitResponse.data);

    // Test 2: Check if message appears in admin list (without auth for testing)
    console.log('\n2. Testing contact list retrieval...');
    try {
      const listResponse = await axios.get(`${API_URL}/api/contact/list`);
      console.log('✅ Contact messages retrieved:', listResponse.data.contacts?.length || 0, 'messages');
    } catch (error) {
      console.log('❌ Contact list requires authentication (expected)');
    }

    console.log('\n🎉 Contact form test completed!');
    console.log('\nTo verify in admin panel:');
    console.log('1. Start the admin panel: cd Admin/saugat && npm run dev');
    console.log('2. Login to admin panel');
    console.log('3. Check "Contact Messages" section');
    console.log('4. You should see the test message there');

  } catch (error) {
    console.log('❌ Contact form test failed:', error.message);
    if (error.response) {
      console.log('Response data:', error.response.data);
    }
  }
}

testContactSubmission(); 