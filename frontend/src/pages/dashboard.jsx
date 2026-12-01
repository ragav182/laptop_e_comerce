import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Dashboard(){
    const location = useLocation();
    const [userdata, setUserdata] = useState("");
    useEffect(()=>{
        setUserdata(location.state)
    },[])

    return(
    <>
    <div>{userdata.email}</div>
    <div>{userdata.password}</div>
    <button onClick={checkendpoint}>button</button>
    </>
    )
}
export default Dashboard
