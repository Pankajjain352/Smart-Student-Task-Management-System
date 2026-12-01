const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn('\n⚠️  MONGODB_URI is not defined in backend/.env!');
    console.warn('   Add: MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/smart_student_task_db\n');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`\n✅ MongoDB Connected Successfully: ${conn.connection.host}`);
    console.log(`   Database Name: ${conn.connection.name}\n`);
    return true;
  } catch (error) {
    console.error('\n❌ MongoDB Connection Error:', error.message);
    return false;
  }
};

module.exports = connectDB;
