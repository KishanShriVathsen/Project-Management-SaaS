import { useState } from "react";
import Side_bar from "../components/Side_bar";
import {MoreVertical} from "lucide-react";
function Tasks(){
        const[tasks,setTasks]=useState([
        {
            id: 1,
            Info:"Design a Landing Page",
            Level:"Hard",
            date:"2026-12-15",
            status:"todo"
        },
        {
            id: 2,
            Info:"Create Login Page",
            Level:"Medium",
            date:"2026-12-16",
            status:"progress"
        },
        {
            id: 3,
            Info:"Create Navbar",
            Level:"Easy",
            date:"2026-12-17",
            status:"done"
        }
        ]);
        const [NewTaskData,SetNewTaskData]=useState({
            Info:"",
            Level:"Easy",
            date:"",
            status:"todo"
        });
    const[NewTask,SetNewTask]=useState(false);
    function handleSubmit(e) {
        e.preventDefault();

        const Store_Task = {
            ...NewTaskData,
            id: Date.now()
        };

        setTasks(prev => [...prev, Store_Task]);

        SetNewTaskData({
            Info: "",
            Level: "Easy",
            date: "",
            status: "todo"
        });

        SetNewTask(false);
    }
    return(
        <>
        <Side_bar/>
        <div className="ml-[20%] flex flex-col gap-5 px-5 mt-5">
            <div className="flex justify-between">
                <h1>Tasks Board</h1>
                <button className="bg-text-accent rounded-sm p-2"><h2>Add +</h2></button>
            </div>
            <div className="grid grid-cols-3 gap-5 ">
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <div className="flex justify-between">
                        <h1>To Do</h1>
                        <MoreVertical size={25}/>
                    </div>
                    {tasks.filter(task => task.status === "todo").map((event,index)=>{
                        return(
                            <div key={index} className="bg-black rounded-2xl p-5 flex flex-col gap-5">
                                <h3>{event.Info}</h3>
                                <div className="flex justify-between">
                                    <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                                    <h5 className="text-text-secondary">{event.date}</h5>
                                </div>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary cursor-pointer" onClick={()=>{SetNewTaskData({Info:"",Level:"Easy",date:"",status:"todo"}); SetNewTask(true);}}>+Add Task</h3>
                    </div>
                </div>
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <div className="flex justify-between">
                        <h1>Progress</h1>
                        <MoreVertical size={25}/>
                    </div>
                    {tasks.filter(task => task.status === "progress").map((event,index)=>{
                        return(
                            <div  key={index} className="bg-black rounded-2xl p-5 flex flex-col gap-5">
                                <h3>{event.Info}</h3>
                                <div className="flex justify-between">
                                    <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                                    <h5 className="text-text-secondary">{event.date}</h5>
                                </div>
                                
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary cursor-pointer" onClick={()=>{SetNewTaskData({Info:"",Level:"Easy",date:"",status:"progress"});SetNewTask(true);}}>+Add Task</h3>
                    </div>
                    
                </div>
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <div className="flex justify-between">
                        <h1>Done</h1>
                        <MoreVertical size={25}/>
                    </div>
                    {tasks.filter(task => task.status === "done").map((event,index)=>{
                        return(
                            <div key={index} className="bg-black rounded-2xl p-5 flex flex-col gap-5">
                                <h3>{event.Info}</h3>
                                <div className="flex justify-between">
                                    <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                                    <h5 className="text-text-secondary">{event.date}</h5>
                                </div>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary cursor-pointer"onClick={()=>{SetNewTaskData({Info:"",Level:"Easy",date:"",status:"done"});SetNewTask(true);}}>+Add Task</h3>
                    </div>
                </div>
            </div>
            {NewTask&&(
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"> 
                    <form className="glass_effect p-5 rounded-sm w-[50%] flex flex-col gap-5"  onSubmit={handleSubmit}>
                        <div className="flex justify-between items-center">
                            <h2>Create New Task</h2>
                            <button className="bg-text-danger rounded-sm px-5 h-10 cursor-pointer hover_animation" type="button" onClick={()=>SetNewTask(false)}><h2>X</h2></button>
                        </div>
                        <div className="w-full flex flex-col gap-5">
                            <input type="text" placeholder="Enter New Task" required className="glass_effect p-2 rounded-sm hover_animation" value={NewTaskData.Info} onChange={(e)=>SetNewTaskData({...NewTaskData,Info:e.target.value})}/>
                            <select className="glass_effect p-2 rounded-sm" value={NewTaskData.Level} onChange={(e)=>SetNewTaskData({ ...NewTaskData,Level:e.target.value})}>
                                <option value="Easy" className="bg-bg-main">Easy</option>
                                <option value="Medium" className="bg-bg-main">Medium</option>
                                <option value="Hard" className="bg-bg-main">Hard</option>
                            </select>
                            <input type="date" required className="glass_effect p-2 rounded-sm" value={NewTaskData.date} onChange={(e)=>SetNewTaskData({...NewTaskData,date: e.target.value})}/>
                            <button type="submit" required className="bg-text-accent rounded-sm px-5 h-10 hover_animation cursor-pointer">Create Task</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
        </>
    );
}

export default Tasks;