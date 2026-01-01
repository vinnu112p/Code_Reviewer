require('dotenv').config();
const app = require('./src/app');

console.log("GEMINI KEY:", process.env.GEMINI_API_KEY);






app.listen(3000, ()=>{
    console.log('Server is running on port http://localhost:3000');
})