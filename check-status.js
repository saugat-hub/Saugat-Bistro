import axios from 'axios';

const services = [
  { name: 'Backend API', url: 'http://localhost:5005' },
  { name: 'Frontend', url: 'http://localhost:5173' },
  { name: 'Admin Panel', url: 'http://localhost:5174' }
];

const checkService = async (service) => {
  try {
    const response = await axios.get(service.url, { timeout: 5000 });
    console.log(`✅ ${service.name}: Running (${response.status})`);
    return true;
  } catch (error) {
    console.log(`❌ ${service.name}: Not running (${error.message})`);
    return false;
  }
};

const checkAllServices = async () => {
  console.log('🔍 Checking service status...\n');
  
  const results = await Promise.all(services.map(checkService));
  const runningCount = results.filter(Boolean).length;
  
  console.log(`\n📊 Summary: ${runningCount}/${services.length} services running`);
  
  if (runningCount === services.length) {
    console.log('🎉 All services are running successfully!');
  } else {
    console.log('⚠️  Some services are not running. Check the terminals.');
  }
};

checkAllServices(); 