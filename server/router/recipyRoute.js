import { Router } from "express";
const r=Router();

//body-parser- יודע להמיר את הנתונים לjson 
import bodyParser from "body-parser";
import { del, getAll, post, put, getById } from "../controller/recipyController.js";
r.use(bodyParser())

r.get('/',getAll)
r.get('/:id',getById)
r.post('/',post)
r.put('/:id',put)
r.delete('/:id',del)


//יצוא 
export default r