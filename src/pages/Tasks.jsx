import Side_bar from "../components/Side_bar";
import {MoreVertical} from "lucide-react";
function Tasks(){
    const To_Do=[
        {
            Info:"Desgin A Landing Page",
            Level:"Hard"
        },

        {
            Info:"Desgin A Landing Page",
            Level:"Medium"
        },

        {
            Info:"Desgin A Landing Page",
            Level:"Easy"
        }
    ]
    const Progress=[
        {
            Info:"Desgin A Landing Page",
            Level:"Hard"
        },

        {
            Info:"Desgin A Landing Page",
            Level:"Medium"
        },

        {
            Info:"Desgin A Landing Page",
            Level:"Easy"
        }
    ]
    const Done=[
        {
            Info:"Desgin A Landing Page",
            Level:"Hard"
        },

        {
            Info:"Desgin A Landing Page",
            Level:"Medium"
        },

        {
            Info:"Desgin A Landing Page",
            Level:"Easy"
        }
    ]
    return(
        <>
        <Side_bar/>
        <div className="ml-[20%] flex flex-col gap-5 px-5 mt-5">
            <div className="flex justify-between">
                <h1>Tasks Board</h1>
                <button className="bg-text-accent rounded-sm p-2"><h2>Add +</h2></button>
            </div>
            <div className="grid grid-cols-3 gap-5">
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <div className="flex justify-between">
                        <h1>To Do</h1>
                        <MoreVertical size={25}/>
                    </div>
                    {To_Do.map((event,index)=>{
                        return(
                            <div key={index} className="bg-black rounded-2xl p-5 flex flex-col gap-5">
                                <h3>{event.Info}</h3>
                                <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary">+Add Task</h3>
                    </div>
                </div>
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <div className="flex justify-between">
                        <h1>Progress</h1>
                        <MoreVertical size={25}/>
                    </div>
                    {Progress.map((event,index)=>{
                        return(
                            <div  key={index} className="bg-black rounded-2xl p-5 flex flex-col gap-5">
                                <h3>{event.Info}</h3>
                                <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary">+Add Task</h3>
                    </div>
                    
                </div>
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <div className="flex justify-between">
                        <h1>Done</h1>
                        <MoreVertical size={25}/>
                    </div>
                    {Done.map((event,index)=>{
                        return(
                            <div key={index} className="bg-black rounded-2xl p-5 flex flex-col gap-5">
                                <h3>{event.Info}</h3>
                                <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary">+Add Task</h3>
                    </div>
                    
                </div>
            </div>
        </div>
        </>
    );
}

export default Tasks;