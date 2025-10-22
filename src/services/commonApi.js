import axios from "axios";
import { BaseUrl } from "./BaseUrl";

// axios
// syntsx-async(method,url,reqbody)=>

const commonApi=async(methods,url,reqBody)=>{

    let configObj={
        method:methods,
        url:url,
        data:reqBody
    }

    return await axios(configObj).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })
}
export default commonApi
