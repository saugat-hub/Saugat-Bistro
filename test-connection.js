import axios from 'axios';

const API_URL = 'http://localhost:5005';

async function testConnections() {
  console.log('Testing Restaurant Reservation System Connections...\n');

  // Test 1: Backend Health Check
  try {
    console.log('1. Testing Backend Health...');
    const healthResponse = await axios.get(API_URL);
    console.log('✅ Backend is running:', healthResponse.data);
  } catch (error) {
    console.log('❌ Backend connection failed:', error.message);
    return;
  }

  // Test 2: Database Connection (via API)
  try {
    console.log('\n2. Testing Database Connection...');
    const productsResponse = await axios.get(`${API_URL}/api/product/list`);
    console.log('✅ Database connected. Products found:', productsResponse.data.products?.length || 0);
  } catch (error) {
    console.log('❌ Database connection failed:', error.message);
  }

  // Test 3: Tables API
  try {
    console.log('\n3. Testing Tables API...');
    const tablesResponse = await axios.get(`${API_URL}/api/tables`);
    console.log('✅ Tables API working. Tables found:', tablesResponse.data.tables?.length || 0);
  } catch (error) {
    console.log('❌ Tables API failed:', error.message);
  }

  // Test 4: Frontend Connection
  try {
    console.log('\n4. Testing Frontend Connection...');
    const frontendResponse = await axios.get('http://localhost:5173');
    console.log('✅ Frontend is running');
  } catch (error) {
    console.log('❌ Frontend connection failed:', error.message);
  }

  // Test 5: Admin Panel Connection
  try {
    console.log('\n5. Testing Admin Panel Connection...');
    const adminResponse = await axios.get('http://localhost:5174');
    console.log('✅ Admin panel is running');
  } catch (error) {
    console.log('❌ Admin panel connection failed:', error.message);
  }

  console.log('\n🎉 Connection test completed!');
  console.log('\nIf all tests passed, your system is ready to use!');
  console.log('\nAccess URLs:');
  console.log('- Backend API: http://localhost:5005');
  console.log('- Frontend: http://localhost:5173');
  console.log('- Admin Panel: http://localhost:5174');
}

testConnections().catch(console.error); 