//req - מידע על הבקשה 
// res - מידע על התגובה 
import user from "../model/users.js"
export const getAll=(req,res)=>{
    user.find()
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}

export const getByUsernameAndPassword=(req,res)=>{
    user.find(req.body.username, req.body.password)
    .then(user=>{
        if(user && user.length > 0)
            res.status(200).send(all)
        else
            res.status(401)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}

export const post=(req,res)=>{
    const y=new user(req.body)
    y.save()
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}

export const put=(req,res)=>{
    user.findByIdAndUpdate(req.params.id,req.body,{new:true})
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}
export const del=(req,res)=>{
    user.findOneAndDelete(req.params.id)
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}