import Side_bar from "../components/Side_bar";
import { Search,Bell} from "lucide-react";
function Dashboard(){
    return(
        <>
        <div className="flex justify-center items-center mt-2  h-[10vh] ">
            <div className="flex-3 flex justify-end">
                <input className="w-[70%] glass_effect p-2 rounded-sm  hover_animation " placeholder="Search Anything"/>
            </div>
            <div className="flex-1 flex justify-around h-full items-center">
                <Search size={30} className=""/>
                <Bell size={30}/>
                <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center"><h1>y</h1></div>
            </div>
        </div>
        <Side_bar/>
        </>
    );
}

export default Dashboard;