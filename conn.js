const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://AdamyaGupta:Adamya123@cluster0.pjfnvsa.mongodb.net/?appName=Cluster0').then((res)=>{
    console.log('Database connected')
}).catch((err) =>{
     console.log(err)
})