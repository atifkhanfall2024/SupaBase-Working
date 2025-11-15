const express = require('express')
const supabasePromise = require('./config/Db')
const app = express()
const fs = require("fs");


app.use(express.json())
 
app.post( '/postusers' ,async(req,res)=>{
    const supabase = await supabasePromise
     const { email, password, name } = req.body;
       const { data, error } = await supabase.auth.signUp({
        email,
        password,
        name
    });

  
  const file = fs.createReadStream('path/to/file.jpg');
  const filename = `avatar-${data.user.id}.jpg`;
  await supabase.storage.from('avatars').upload(filename, file);

    if (error) return res.status(400).json({ error: error.message });
        res.json({ message: "Signup successful", user: data.user });
})


app.listen(4000 , ()=>{
    console.log('Server is Listening');
})