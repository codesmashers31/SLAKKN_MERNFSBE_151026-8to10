
const arr = [] 




const falback=[
  { id: 1797398714500, name: 'Node', mobile: 435435435 },
  { id: 1797398718720, name: 'Node', mobile: 43546456567 },
  { id: 1797398723133, name: 'React', mobile: 43546456567 },
  { id: 1797398726736, name: 'HTML', mobile: 43546456567 }
]

export const addingStudentsData = (req,res)=>{

    console.log(req.headers.authorization);

    const {name,mobile} = req.body

    if(!name || !mobile){
        res.status(404).json({msg:"Data is Invalid"})
        return
    }

    const obj = {id:Date.now(),name,mobile}

    arr.push(obj)

    console.log(arr);
    

    res.status(201).json({msg:"Successfully Added into Array",datas:req.headers.authorization})
    

}

export const getStudentsData = (req,res)=>{


    if(arr.length==0){
        res.status(404).json({msg:"No Datas Found"})
        return
    }

    res.status(200).json({arr})

}


export const getById = (req,res)=>{

//   console.log(req);

const {userid} = req.params

//console.log(userid);

//console.log(arr);

const datasget = arr.length == 0 ?falback.find((e)=>e.id==userid):arr.find((e)=>e.id==userid)

console.log(datasget);


if(!datasget) {
    res.status(404).json({msg:"No Datas found"})
    return
}

res.status(200).json({datasget})

  
  

}


export const getByquery = (req,res)=>{

   
    console.log(req.query);
    


}