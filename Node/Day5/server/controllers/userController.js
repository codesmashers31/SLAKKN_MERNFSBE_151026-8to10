let arr = []
export const resgiterProcess = (req,res)=>{

    // console.log(req.body);

    const {name,age,email,mobile} = req.body

    

    let obj = {name,age,email,mobile}

    arr.push(obj)

    console.log(arr);

    // console.log(res);
    
    res.status(201).json({msg:"Successfully added in the array",myarr:arr})    
    

}

export const getDatas = (req,res)=>{

   res.status(200).json({datas:arr})


}