import axios from 'axios';
import { useParams } from 'react-router-dom';
import { apiUrluser } from '../../apiURl';
import { useState,useEffect } from 'react';
import ToastPortal from "../ToastPortal/toastPortal.js";

function VerifyEmail () {
    const {token} = useParams();
    const [toast, setToast] = useState({show:false, type:"", msg:""});
    useEffect(()=>{
        axios.get(apiUrluser + "verifyEmail/" + token)
        .then (()=>{
            setToast({show:true, type:"success", msg: res.data});
            setTimeout(() => setToast({ show: false }), 3000);
        }) .catch ((err)=>{
            setToast({show:true, type:"error", msg:"Error Verification Email ❌"});
            setTimeout(() => setToast({ show: false }), 3000);
        });
    })

    return (
        <></>
    )
}

export default VerifyEmail;