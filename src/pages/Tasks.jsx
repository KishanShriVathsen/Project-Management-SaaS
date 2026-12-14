import { useState,useEffect } from "react";
import Side_bar from "../components/Side_bar";
import { MoreVertical} from "lucide-react";
function Tasks(){
        const [tasks,setTasks] = useState(()=>{
            const savedTasks = localStorage.getItem("tasks");
                return savedTasks ? JSON.parse(savedTasks) : [];
            }
        );
        const [projects]=useState(()=>{const savedProjects=localStorage.getItem("projects");
            return savedProjects?JSON.parse(savedProjects):[]

        });
        useEffect(()=>{localStorage.setItem("tasks",JSON.stringify(tasks));},[tasks]);
        const[NewTaskData,SetNewTaskData]=useState({
            Info:"",
            Level:"Easy",
            date:"",
            status:"todo",
            project: ""
        });
    const[NewTask,SetNewTask]=useState(false);
    function handleSubmit(e) {
        e.preventDefault();
        if (EditMode) {
            setTasks(prev =>prev.map(task =>task.id === SelectedTask? { ...task, ...NewTaskData }: task));
        } 
        else {
            const Store_Task={...NewTaskData,id:Date.now()};
            setTasks(prev=>[...prev, Store_Task]);
        }
        SetNewTaskData({
            Info: "",
            Level: "Easy",
            date: "",
            status: "todo",
            project: ""
        });
        SetNewTask(false);
        SetEditMode(false);
        SetSelectedTask(null);
    }
    const[Task_Menu,setTask_Menu]=useState(null);
    const [EditMode, SetEditMode] = useState(false);
    const [SelectedTask, SetSelectedTask] = useState(null);

    function handleDeleteTask(taskId) {
        setTasks(prev=>prev.filter(task=>task.id!==taskId));
        setTask_Menu(null);
    }
   const [DeleteConfirm, SetDeleteConfirm] = useState(false);
   const [SelectedDeleteTask, SetSelectedDeleteTask] = useState(null);

    function handleChangeStatus(taskId, newStatus) {
        setTasks(prev=>prev.map(task=>task.id===taskId?{...task,status:newStatus}:task));
        setTask_Menu(null);
    }
    return(
        <>
        <Side_bar/>
        <div className="ml-[20%] flex flex-col gap-5 px-5 mt-5">
                <h1>Tasks Board</h1>
        <div className="grid grid-cols-3 gap-5 ">
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <h1>To Do</h1>
                    {tasks.filter(task=>task.status==="todo").map((event,index)=>{
                        return(
                            <div key={index} className="bg-black  relative rounded-2xl p-5 flex flex-col gap-5">
                                <div className="  flex  justify-between">
                                    <h3>{event.Info}</h3>
                                    <div className="glass_effect cursor-pointer flex justify-center items-center p-0.5">
                                        <button onClick={()=>setTask_Menu(Task_Menu===event.id?null:event.id)}><MoreVertical size={25}/></button>
                                    </div>
                                </div>
                                {Task_Menu===event.id&&(
                                            <div className="absolute right-0 top-15 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>{SetSelectedTask(event.id); SetNewTaskData({Info: event.Info,Level: event.Level,date: event.date,status: event.status,project: event.project || ""});SetEditMode(true);SetNewTask(true);setTask_Menu(null);}}>Edit Task</button>
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>handleChangeStatus(event.id,"progress")}>Change Status</button>
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={() => {SetSelectedDeleteTask(event.id);SetDeleteConfirm(true);setTask_Menu(null);}}>Delete Task</button>
                                            </div>
                                )}
                                <div className="flex justify-between">
                                    <h5 className={event.Level==="Hard"?"bg-red-400 glass_effect w-20 text-center text-black":event.Level=="Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                                    <h5 className="text-text-secondary">{event.date}</h5>
                                </div>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary cursor-pointer" onClick={()=>{SetNewTaskData({Info:"",Level:"Easy",date:"",status:"todo",project: ""});SetEditMode(false);SetSelectedTask(null); SetNewTask(true);}}>+Add Task</h3>
                    </div>
                </div>
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <h1>Progress</h1>
                    {tasks.filter(task=>task.status==="progress").map((event,index)=>{
                        return(
                            <div  key={index} className="bg-black relative rounded-2xl p-5 flex flex-col gap-5">
                                <div className="flex  justify-between">
                                    <h3>{event.Info}</h3>
                                    <div className="glass_effect cursor-pointer flex justify-center items-center p-0.5">
                                        <button onClick={()=>setTask_Menu(Task_Menu===event.id?null:event.id)}><MoreVertical size={25}/></button>
                                    </div>
                                </div>
                                {Task_Menu===event.id&&(
                                            <div className="absolute right-0 top-15 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={()=> { SetSelectedTask(event.id); SetNewTaskData({Info: event.Info,Level: event.Level,date: event.date,status: event.status,project: event.project || ""});SetEditMode(true);SetNewTask(true);setTask_Menu(null);}}>Edit Task</button>
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>handleChangeStatus(event.id,"done")}>Change Status</button>
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={() => {SetSelectedDeleteTask(event.id);SetDeleteConfirm(true);setTask_Menu(null);}}>Delete Task</button>
                                            </div>
                                )}
                                <div className="flex justify-between">
                                    <h5 className={event.Level==="Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level=="Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                                    <h5 className="text-text-secondary">{event.date}</h5>
                                </div>
                                
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary cursor-pointer" onClick={()=>{SetNewTaskData({Info:"",Level:"Easy",date:"",status:"progress",project: ""});SetEditMode(false);SetSelectedTask(null); SetNewTask(true);}}>+Add Task</h3>
                    </div>
                    
                </div>
                <div className="glass_effect p-5 flex flex-col gap-5">
                    <h1>Done</h1>
                    {tasks.filter(task=>task.status==="done").map((event,index)=>{
                        return(
                            <div key={index} className="bg-black  relative rounded-2xl p-5 flex flex-col gap-5">
                                <div className="flex  justify-between">
                                    <h3>{event.Info}</h3>
                                    <div className="glass_effect cursor-pointer flex justify-center items-center p-0.5">
                                        <button onClick={()=>setTask_Menu(Task_Menu===event.id?null:event.id)}><MoreVertical size={25}/></button>
                                    </div>
                                </div>
                                {Task_Menu===event.id&&(
                                            <div className="absolute right-0 top-15 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={()=> { SetSelectedTask(event.id); SetNewTaskData({Info: event.Info,Level: event.Level,date: event.date,status: event.status,project: event.project || ""});SetEditMode(true);SetNewTask(true);setTask_Menu(null);}}>Edit Task</button>
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>handleChangeStatus(event.id,"todo")}>Change Status</button>
                                                <button className="border p-0.5 rounded-sm hover_animation" onClick={() => {SetSelectedDeleteTask(event.id);SetDeleteConfirm(true);setTask_Menu(null);}}>Delete Task</button>
                                            </div>
                                )}
                                <div className="flex justify-between">
                                    <h5 className={event.Level === "Hard" ? "bg-red-400 glass_effect w-20 text-center text-black" : event.Level == "Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black":"bg-green-400 glass_effect w-20 text-center text-black"}>{event.Level}</h5>
                                    <h5 className="text-text-secondary">{event.date}</h5>
                                </div>
                            </div>
                        );
                    })}
                    <div className="flex justify-center items-center">
                        <h3 className="text-text-secondary cursor-pointer" onClick={() => {SetNewTaskData({Info: "",Level: "Easy",date: "",status: "done",project: ""});SetEditMode(false);SetSelectedTask(null);SetNewTask(true);}}>+Add Task</h3>
                    </div>
                </div>
            </div>
            {NewTask&&(
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"> 
                    <form className="glass_effect p-5 rounded-sm w-[50%] flex flex-col gap-5"  onSubmit={handleSubmit}>
                        <div className="flex justify-between items-center">
                            <h2>{EditMode ? "Edit Task" : "Create New Task"}</h2>
                            <button className="bg-text-danger rounded-sm px-5 h-10 cursor-pointer hover_animation" type="button" onClick={()=>{SetNewTask(false);SetEditMode(false);SetSelectedTask(null);}}><h2>X</h2></button>
                        </div>
                        <div className="w-full flex flex-col gap-5">
                            <input type="text" placeholder="Enter New Task" required className="glass_effect p-2 rounded-sm hover_animation" value={NewTaskData.Info} onChange={(e)=>SetNewTaskData({...NewTaskData,Info:e.target.value})}/>
                            <select className="glass_effect p-2 rounded-sm" value={NewTaskData.Level} onChange={(e)=>SetNewTaskData({...NewTaskData,Level:e.target.value})}>
                                <option value="Easy" className="bg-bg-main">Easy</option>
                                <option value="Medium" className="bg-bg-main">Medium</option>
                                <option value="Hard" className="bg-bg-main">Hard</option>
                            </select>
                            <select className="glass_effect p-2 rounded-sm" value={NewTaskData.project} onChange={(e)=>SetNewTaskData({ ...NewTaskData, project: e.target.value })} >
                                <option value="">Select Project</option>
                                {projects.map((project,index)=>(
                                    <option key={index} value={project.name}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                            <input type="date" required className="glass_effect p-2 rounded-sm" value={NewTaskData.date} onChange={(e)=>SetNewTaskData({...NewTaskData,date: e.target.value})}/>
                            <button type="submit" required className="bg-text-accent rounded-sm px-5 h-10 hover_animation cursor-pointer">{EditMode ? "Update Task" : "Create Task"}</button>
                        </div>
                    </form>
                </div>
            )}


            {DeleteConfirm && (
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                    <div className="glass_effect p-6 rounded-xl w-[40%] flex flex-col gap-5">
                        <h2>Delete Task?</h2>
                        <p>Are you sure you want to delete this task?</p>
                        <div className="flex justify-end gap-3">
                            <button className="border p-2 rounded-sm" type="button" onClick={()=>{SetDeleteConfirm(false); SetSelectedDeleteTask(null); }}>Cancel</button>
                            <button className="bg-text-danger p-2 rounded-sm hover_animation" type="button" onClick={()=>{handleDeleteTask(SelectedDeleteTask);SetDeleteConfirm(false); SetSelectedDeleteTask(null); }}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
        </>
    );
}

export default Tasks;