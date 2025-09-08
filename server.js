const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const cors=require('cors')
dotenv.config(); 

const app = express();
app.use(cors({
  origin: "*" // to connect on any domain
}))
 
connectDB();

app.use(express.json());

// to get the images for the users and the courses 
app.use('/uploads', express.static(path.join(__dirname, 'uploads/users')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads/courses')));

//routes
const userRouter = require('./routes/user.routes');
const courseRouter = require('./routes/course.routes');
const contactRouter=require('./routes/contact.routes')

//routes connecting
app.use('/users', userRouter);      
app.use('/courses', courseRouter);   
app.use('/contact', contactRouter);

const PORT = process.env.PORT || 5000; //working port
app.listen(PORT, () => {
  console.log(` Server is running `); // message
});
