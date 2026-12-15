
import {useEffect, useState} from "react";
import {supabase} from "../supabaseClient";
import {Navigate} from "react-router-dom";

function ProtectedRoute({children}) {

    const [loading, setLoading]=useState(true);
    const [isAuthenticated, setIsAuthenticated]=useState(false);

    useEffect(()=>{
        async function checkSession() {
            const {data,error}=await supabase.auth.getSession();

            if (error){
                console.log(error.message);
            }

            if(data.session){
                setIsAuthenticated(true);
            }

            setLoading(false);
        }

        checkSession();
    },[]);

    if (loading){
        return <p>Checking authentication...</p>;
    }

    if (isAuthenticated){
        return children;
    }

    return <Navigate to="/"replace />;
}

export default ProtectedRoute;
