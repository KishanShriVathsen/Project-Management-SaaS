import Team from '../assets/Team.png';
import { Link } from 'react-router-dom';
import {supabase} from '../supabaseClient';
import { useState } from 'react';
function Register(){
    const[username,setUsername]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[confirmPassword,setConfirmPassword]=useState("");

    const[message,setMessage]=useState("");
    const[loading,setLoading]=useState(false);

    async function handleRegister(event){
        event.preventDefault();
        if(password!==confirmPassword){
            setMessage("password didn't Match!");
            return
        }
        setLoading(true);
        setMessage("");
        try{
            const{data,error}=await supabase.auth.signUp({
                email:email,
                password:password,
                options:{ //stores the username as user metadata.
                    data:{
                        username:username
                    }
                }
            });
        
            if(error){
                throw error;
            }
            if(data.session){//this checks whether Supabase has created an active login session after registration /data.session → The user's active login session (contains authentication tokens)
                setMessage("Account created successfully!");
            }
            else{//data.session is null → User is registered, but email confirmation is required before login.
                setMessage("Check Your Email To confirm Your Account");
            }
        }
        catch(error){
            setMessage(error.message);
        }
        finally{
            setLoading(false);
        }
    }
    return(
        <div className='flex p-[2%] justify-between min-w-0 max-sm:flex-col max-sm:p-5'>
            <div className='flex flex-col gap-[10%] max-sm:gap-8'>
                <h1>Project Management SaaS</h1>
                <div className='max-sm:flex max-sm:gap-4'>
                    <img src={Team} alt="Team" className='max-sm:w-40'/>
                    <h2 className='max-sm:text-sm text-text-secondary'>Plan.Organize.Achieve More</h2>
                </div>
                <h3 className='max-sm:text-xs text-text-secondary'>The Modern Way To Manage Your Project And Teams</h3>
            </div>
            <div className='flex flex-col gap-[5%] max-sm:mt-10'>
                <div className='flex justify-between gap-100 max-sm:gap-0'>
                    <Link to="/" className='hover_animation'><h2>Login</h2></Link>
                    <h2 className='border-b-2 border-text-accent'>Register</h2>
                </div>
                <form className='flex flex-col gap-8 mt-5' onSubmit={handleRegister}>
                    <input type="text" required placeholder='Enter Your UserName' value={username}  onChange={(e)=>setUsername(e.target.value)} className='bg-text-normal text-black p-3 rounded-sm'/>{/*required is an HTML attribute that makes an input field mandatory. */}
                    <input type="email" required placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-text-normal text-black p-3 rounded-sm'/>
                    <input type="password" required placeholder='Password'value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-text-normal text-black p-3 rounded-sm'/>
                    <input type="password" required placeholder='Re-Enter Your Password' value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} className='bg-text-normal text-black p-3 rounded-sm'/>
                    
                   <div className='bg-text-accent text-white p-2 rounded-sm  hover_animation text-center'><button type='submit' disabled={loading}>{loading ?"Creating Account...":"Create Account"}</button></div> 
                </form>
                {message && (
                    <div className="bg-green-500/10 border border-green-500/30 
                                    text-green-400 p-3 rounded-sm text-sm mt-3">
                        <p>{message}</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Register