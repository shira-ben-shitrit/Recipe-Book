import express from 'express'
import r from './router/recipyRoute.js';
import mongoose from 'mongoose';
import cors from 'cors'
import ru from './router/userRoute.js';
const app=express()
app.use(cors())
// הגדרת התקיה של התמונות לציבורית 
app.use(express.static('img'))
// לכל הקרייאות מטבלת מוצרים יש לכתוב לפני את המילה RECIPIES
app.use('/recipies',r)
app.use('/users',ru)

// Access to XMLHttpRequest at 'http://localhost:3001/recipies/' 
// from origin 'http://localhost:4200' 
// has been blocked by CORS policy: 
// No 'Access-Control-Allow-Origin' header is present on the requested resource.
 

//חיבור ל db 
mongoose.connect(`mongodb+srv://adi215117:2nJ8CHFmcU3wMsJQ@cluster.h1gj5.mongodb.net/`)
.then(()=>console.log('connect')
)
.catch(err=>console.log(err.message)
)
app.listen('3001',
    ()=>{console.log('server run');
})