import axios from "axios";
import { useState } from "react";

const App = () => {
  const [datas,setDatas] = useState({username:"",usermobile:"",userage:""})


  
  const handleChange = (e)=>{

    setDatas({...datas,[e.target.name]:e.target.value})
       

  }


  const handleSubmit =async(e)=>{

    e.preventDefault()

    try {

      const res = await axios.post("http://localhost:5000/api/users/register",datas)

      alert(res.data.msg)

      setDatas({username:"",usermobile:"",userage:""})
      
    } catch (error) {

      alert(error.response.data.msg)
      
    }

  }



  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username"  onChange={handleChange} value={datas.username}  placeholder="Enter the Name" />
        <input type="text" name="usermobile"  onChange={handleChange} value={datas.usermobile}  placeholder="Enter the Name" />
        <input type="text" name="userage"  onChange={handleChange} value={datas.userage}  placeholder="Enter the Name" />

         
      <input type="submit" value={"Register"} />
      </form>
    </>
  );
};

export default App;