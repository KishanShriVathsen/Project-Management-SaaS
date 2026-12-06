import Side_bar from "../components/Side_bar";
import { Search,Bell,File,MoreVertical} from "lucide-react";
import { Link } from "react-router-dom";

function Project(){
    const projects = [
        {name:"Project A",progress:70},
        {name:"Project B",progress:40},
        {name:"Project C",progress:90},
        {name:"Project D",progress:20}
    ];
    return(
        <>
        <div className="flex justify-center items-center mt-2  h-[10vh] ">
            <div className="flex-3 flex justify-end">
                <input className="w-[70%] glass_effect p-2 rounded-sm  hover_animation " placeholder="Search Anything"/>
            </div>
            <div className="flex-1 flex justify-around h-full items-center">
                <Search size={30} className="hover_animation"/>
                <Bell size={30} className="hover_animation"/>
                <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h1>y</h1></div>
            </div>
        </div>
        <div className="ml-[20%] flex flex-col gap-5 px-5">
            <div className="flex justify-between items-center">
                <div>
                    <h1>Project</h1>
                    <p>Manage All Your Project In One Place</p>
                </div>
                <button className="bg-text-accent rounded-sm px-5 h-10"><h3>+New Project</h3></button>
            </div>
            <div className="flex gap-5">
                <div className="glass_effect p-2 rounded-sm"><h4>All(4)</h4></div>
                <div className="glass_effect p-2 rounded-sm"><h4>Active(4)</h4></div>
                <div className="glass_effect p-2 rounded-sm"><h4>Completed(0)</h4></div>
            </div>

            
            <div className="grid grid-cols-3 gap-5">
                {projects.map((event,index)=>{
                return(
                    <Link to="/Project_Details" key={index} className="glass_effect p-4 flex flex-col gap-5">
                        <div className="flex justify-between">
                            <File size={25}/>
                            <MoreVertical size={25}/>
                        </div>
                        <div>
                            <h2>{event.name}</h2>
                            <p>Build A Morden Website Which Should Be Heplful For Real Time Solution</p>
                        </div>
                        <div>
                            <h3 className="flex justify-end px-5">{`${event.progress}%`}</h3>
                            <div className="glass_effect w-full h-2 rounded-2xl overflow-hidden">
                                <div className="bg-text-accent h-full rounded-2xl transition-all duration-500" style={{width:`${event.progress}%`}}>
    
                                </div>
                            </div>
                            <p className="flex justify-end px-5">Due Dec 5</p>
                        </div>
                    </Link>
                )
            })}

            </div>
        </div>
        <Side_bar/>
        </>
    );
}

export default Project