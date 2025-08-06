import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // ensures no duplicate email
  },
  password: {
    type: String,
    required: true,
  },
  
  FullName:{
    type:String,
    required:false
  }
});

const User = mongoose.model('User', userSchema);
export default User;
