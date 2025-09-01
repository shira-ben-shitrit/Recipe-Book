import { Router } from "express";
const ru=Router();

//body-parser- יודע להמיר את הנתונים לjson 
import bodyParser from "body-parser";
import { del, getAll, post, put, getByUsernameAndPassword } from "../controller/userControoler.js";
ru.use(bodyParser())

ru.get('/',getAll)
ru.get('/login',getByUsernameAndPassword)
ru.post('/register',post)
ru.put('/:id',put)
ru.delete('/:id',del)


//יצוא 
export default ru