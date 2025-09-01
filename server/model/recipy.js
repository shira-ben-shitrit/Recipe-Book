import { model, Schema } from "mongoose";

// היא יודעת לייצר כמו טבלה במסד 
const recipies=Schema({
    name:String,
    difficultLevel:Number,
    time:Number,
    ingrediets: [String],
    img:String,
})

// יצוא 
export default model('recipies',recipies)