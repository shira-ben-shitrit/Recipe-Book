import { model, Schema } from "mongoose";

// היא יודעת לייצר כמו טבלה במסד 
const user=Schema({
    username:String,
    password:String
})

// יצוא 
export default model('users',user)