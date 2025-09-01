//req - מידע על הבקשה 
// res - מידע על התגובה 
import recipy from "../model/recipy.js"
export const getAll=(req,res)=>{
    recipy.find()
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}

export const getById=(req,res)=>{
    recipy.findById(req.params.id)
    .then(rec=>{
        if(rec && rec.length > 0)
            res.status(200).send(all)
        else
            res.status(204)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}

export const post=(req,res)=>{
    const y=new recipy(req.body)
    y.save()
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}

export const put=(req,res)=>{
    recipy.findByIdAndUpdate(req.params.id,req.body,{new:true})
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}
export const del=(req,res)=>{
    recipy.findOneAndDelete(req.params.id)
    .then(all=>{
        res.status(200).send(all)
    })
    .catch(err=>{
        res.status(404).send(err)
    })
}