import Team from '../assets/Team.png';
import Google from '../assets/Google.png';
import GitHub from '../assets/GitHub.png';
import { Link,useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { supabase } from '../supabaseClient';
function Login(){
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const [message, setMessage]=useState("");
    const [loading, setLoading]=useState(false);
    const navigate=useNavigate();

    async function handleLogin(event) {
        event.preventDefault();

        setLoading(true);
        setMessage("");
        try{
            const{data,error}=await supabase.auth.signInWithPassword({ //data contains the authenticated user and session
                email:email,
                password:password
            })
            if(error){
                throw error;
            }
            setMessage("Login successfully");
            navigate("/dashboard");
        }
        catch(error){
            setMessage(error.message);
        }
        finally{
            setLoading(false);
        }
    }
    
    return(
        <div className='flex p-[2%] justify-between min-w-0'>
            <div className='flex flex-col gap-[10%]'>
                <h1>Project Management SaaS</h1>
                <img src={Team} alt="Team" />
                <h2>Plan.Organize.Achieve More</h2>
                <h3>The Modern Way To Manage Your Project And Teams</h3>
            </div>
            <div>
                <div className='flex justify-between gap-100'>
                    <h2 className='border-b-2 border-text-accent'>Login</h2>
                    <Link to="/register"className='hover_animation'><h2>Register</h2></Link>
                </div>
                <form className='flex flex-col gap-8 mt-5' onSubmit={handleLogin}>
                    <h2>Welcome Back!</h2>
                    <p>Sign in to continue to Trackflow</p>
                    <input type="email" required placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-text-normal text-black p-3 rounded-sm'/>{/*required is an HTML attribute that makes an input field mandatory. */}
                    <input type="password" required placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-text-normal text-black p-3 rounded-sm'/>
                    {message && <p>{message}</p>}
                    <div className='flex justify-between'>
                        <div className='flex gap-2'>
                            <input type="checkbox" id='remember-login' />
                            <label htmlFor='remember-login'>Remember Me</label>
                        </div>
                        <p className='text-text-accent'>Forgot Password?</p>
                    </div>
                    <div className='bg-text-accent text-white p-2 rounded-sm text-center hover_animation'><button type='submit' disabled={loading} >{loading?"Logging in...":"Login"} </button></div>
                </form>
                <div className='flex flex-col items-center gap-5'>
                    <div><p className='text-text-disabled mt-5'>Or Continue With</p></div>
                    
                    <div className='flex justify-between w-[50%]'>
                        <div className='flex gap-2 items-center'>
                            <img src={Google} alt="Google" className='h-5'/>
                            <h3>Google</h3>
                        </div> 
                        <div className='flex gap-2 items-center'>
                            <img src={GitHub} alt="GitHub" className='h-5'/>
                            <h3>GitHub</h3>
                        </div>                       
                    </div>
                    <p>Dont Have An Account? <Link to="/register" className='text-text-accent inline-block hover_animation'>Register</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Login