import{ LayoutDashboard,FolderKanban,ListChecks,Users,ChartNoAxesCombined,Bot,Settings,LogOut} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
function Side_bar(){
    const navigate = useNavigate();
    async function handleLogout() {
        const {error}=await supabase.auth.signOut();
    
        if (error){
            console.log(error.message);
            return;
        }
    
        navigate("/");
    }
    return(
        <aside className="glass_effect w-[20%] h-[90vh] flex items-center fixed top-[5vh] left-0 max-sm:top-[10vh] max-sm:w-[35%] max-sm:items-start">
            <div>
                <ul className="flex flex-col gap-10 p-2 ml-2 max-sm:p-0 max-sm:mt-5 max-sm:gap-15">
                    <Link to="/dashboard" className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><LayoutDashboard className="max-sm:size-5"/><h3 >DashBoard</h3></Link>
                    <Link to="/Project" className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><FolderKanban className="max-sm:size-5"/><h3>Project</h3></Link>
                    <Link to="/Tasks" className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><ListChecks className="max-sm:size-5"/><h3>My Task</h3></Link>
                    <Link to="/Team" className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><Users className="max-sm:size-5"/><h3>Team</h3></Link>
                    <Link to="/Reports" className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><ChartNoAxesCombined className="max-sm:size-5"/><h3>Reports</h3></Link>
                    <Link to="/ChatBot" className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><Bot className="max-sm:size-5"/><h3>ChatBot</h3></Link>
                    <li className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer"><Settings className="max-sm:size-5"/><h3>Setting</h3></li>
                    <li className="hover_animation flex gap-2 max-sm:gap-1 hover:text-text-accent cursor-pointer" onClick={handleLogout}><LogOut className="max-sm:size-5"/><h3>LogOut</h3></li>
                </ul>
            </div>
        </aside>
    );
}
export default Side_bar;