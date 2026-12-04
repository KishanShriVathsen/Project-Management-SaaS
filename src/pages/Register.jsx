import Team from '../assets/Team.png';
import { Link } from 'react-router-dom';
function Register(){
    return(
        <div className='flex p-[2%] justify-between min-w-0'>
            <div className='flex flex-col gap-[10%]'>
                <h1>Project Management SaaS</h1>
                <img src={Team} alt="Team" />
                <h2>Plan.Organize.Achieve More</h2>
                <h3>The Modern Way To Manage Your Project And Teams</h3>
            </div>
            <div className='flex flex-col gap-[5%]'>
                <div className='flex justify-between gap-100'>
                    <Link to="/" className='hover_animation'><h2>Login</h2></Link>
                    <h2 className='border-b-2 border-text-accent'>Register</h2>
                </div>
                <form className='flex flex-col gap-8 mt-5'>
                    <input type="text" required placeholder='Enter Your UserName' className='bg-text-normal text-black p-3 rounded-sm'/>{/*required is an HTML attribute that makes an input field mandatory. */}
                    <input type="email" required placeholder='Email' className='bg-text-normal text-black p-3 rounded-sm'/>
                    <input type="password" required placeholder='Password' className='bg-text-normal text-black p-3 rounded-sm'/>
                    <input type="password" required placeholder='Re-Enter Your Password' className='bg-text-normal text-black p-3 rounded-sm'/>
                    <div>
                        <p className='text-text-accent'>Forgot Password?</p>
                    </div>
                    
                   <Link to="/dashboard" className='bg-text-accent text-white p-2 rounded-sm  hover_animation text-center'><button type='submit'>Create Account</button></Link> 
                </form>
            </div>
        </div>
    )
}

export default Register