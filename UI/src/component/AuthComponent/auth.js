import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Auth () {
    const navigate = useNavigate();
    useEffect(()=>{
        let path = window.location.pathname;
        if (
            path==='/admin' 
            || path==='/managestudents' 
            || path==='/epadmin' 
            || path==='/cpadmin' 
            || path==='/addclass' 
            || path==='/addsubject' 
            || path==='/addtopic'
        ) {
            if (!localStorage.getItem('token') || localStorage.getItem('role')!=='admin') {
                navigate('/login');
            }
        }
        else if (
            path==='/student' 
            || path==='/epstudent' 
            || path==='/cpstudent' 
            || path==='/createplan' 
            || path==='/addtask'
            || path==='/edit-habit'
            || path==='/habit-history'
            || path==='/habit-analytics'
            || path==='/burnout-history'
            || path==='/burnout-analytics'
            || path==='/mytask'
            || path==='/timetable'
        ) {
            if (!localStorage.getItem('token') || localStorage.getItem('role')!=='student') {
                navigate('/login');
            }
        }
        else {
            if (localStorage.getItem('role')==='/admin') {
                navigate('/admin');
            }
            else if (localStorage.getItem('role')==='/student') {
                navigate('/student');
            }
            else {
                navigate(path);
            }
        }
    }, []);

    return (
        <></>
    )
}

export default Auth;