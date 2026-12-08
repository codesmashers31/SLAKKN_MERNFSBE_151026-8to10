import { useId } from "react";

function EmailField() {
    const emailId = useId();

    const numberid = useId();
    
    console.log(numberid);
    

  return (
    <div>
      <label htmlFor={emailId}>Email</label>
      <input id={emailId} type="email" />
    </div>
  );
}

export default EmailField