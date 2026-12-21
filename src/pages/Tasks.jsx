import { useState,useEffect } from "react";
import Side_bar from "../components/Side_bar";
import { MoreVertical} from "lucide-react";
import { supabase } from "../supabaseClient";
import Footer from "../components/footer";
function Tasks(){
        const [tasks,setTasks]=useState([]);
        const [projects,setProjects]=useState([]);
        useEffect(()=>{
            async function FetchData() {

                const {data:taskData,error:taskError}=await supabase .from("tasks") .select("*") .order("created_at", { ascending: false });

                if (taskError){
                  
                    return;
                }

                setTasks(taskData);

                const {data:projectData,error:projectError}=await supabase .from("projects") .select("*") .order("created_at", { ascending: false });

                if (projectError) {
                  
                    return;
                }

                setProjects(projectData);
            }
            FetchData();
        }, []);
        const[NewTaskData,SetNewTaskData]=useState({
            Info:"",
            Level:"Easy",
            date:"",
            status:"todo",
            project: ""
        });
    const[NewTask,SetNewTask]=useState(false);
    async function handleChangeStatus(taskId, newStatus) {

        const {data:{user},error:userError}=await supabase.auth.getUser();

        if (userError || !user) {
           
            return;
        }

        const {data,error}=await supabase
            .from("tasks")
            .update({ status:newStatus})
            .eq("id", taskId)
            .eq("user_id", user.id)
            .select()
            .single();

        if (error) {
           
            return;
        }

        setTasks(prev=>prev.map(task=>task.id===taskId?data:task));

        setTask_Menu(null);

      
    }

    
    async function handleSubmit(e) {
        e.preventDefault();

        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            console.log("User not authenticated");
            return;
        }

        const taskData = {
            title: NewTaskData.Info,
            difficulty: NewTaskData.Level,
            due_date: NewTaskData.date,
            status: NewTaskData.status,
            project_id: NewTaskData.project || null,
            user_id: user.id
        };

        if (EditMode) {
            const { data, error } = await supabase
                .from("tasks")
                .update({
                    title: taskData.title,
                    difficulty: taskData.difficulty,
                    due_date: taskData.due_date,
                    status: taskData.status,
                    project_id: taskData.project_id
                })
                .eq("id", SelectedTask)
                .eq("user_id", user.id)
                .select()
                .single();

            if (error) {
                console.log(error.message);
                return;
            }

            setTasks(prev =>
                prev.map(task => task.id === SelectedTask ? data : task)
            );

        } else {
            console.log("Selected Project ID:", NewTaskData.project);

            const { data, error } = await supabase
                .from("tasks")
                .insert([taskData])
                .select()
                .single();

            console.log("Insert Error:", error);
            console.log("Inserted Task:", data);

            if (error) {
                console.log(error.message);
                return;
            }

            setTasks(prev => [data, ...prev]);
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


   const [DeleteConfirm, SetDeleteConfirm] = useState(false);
   const [SelectedDeleteTask, SetSelectedDeleteTask] = useState(null);


    async function handleDeleteTask(taskId) {

        const {data:{user},error:userError}=await supabase.auth.getUser();

        if (userError||!user) {
          
            return;
        }

        const {data,error}=await supabase
            .from("tasks")
            .delete()
            .eq("id",taskId)
            .eq("user_id",user.id)
            .select();

        if (error){
           
            return;
        }

        if (!data||data.length===0) {
           
            return;
        }

        setTasks(prev=>prev.filter(task=>task.id!==taskId));

        // Close confirmation modal after success
        SetDeleteConfirm(false);
        SetSelectedDeleteTask(null);
        setTask_Menu(null);
      
    }

    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex-1">
                <div className="ml-[20%] flex flex-col gap-5 px-5 mt-5 max-sm:ml-[34%]">
                <div className="text-center"><h1>Tasks Board</h1></div>
                <div className="grid grid-cols-3 gap-5 max-sm:grid-cols-1 max-sm:gap-15">
                        <div className="glass_effect p-5 flex flex-col gap-5">
                            <h1>To Do</h1>
                            {tasks.filter(task=>task.status==="todo").map((event,index)=>{
                                return(
                                    <div  key={event.id} className="bg-black  relative rounded-2xl p-5 flex flex-col gap-5 max-sm:p-2">
                                        <div className="  flex  justify-between">
                                            <h2>{event.title}</h2>
                                            <div className="glass_effect cursor-pointer flex justify-center items-center p-0.5 h-10">
                                                <button onClick={()=>setTask_Menu(Task_Menu===event.id?null:event.id)}><MoreVertical size={25}/></button>
                                            </div>
                                        </div>
                                        {Task_Menu===event.id&&(
                                                    <div className="absolute right-0 top-15 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>{SetSelectedTask(event.id); SetNewTaskData({Info: event.title,Level: event.difficulty,date: event.due_date,status: event.status,project: event.project_id || ""});SetEditMode(true);SetNewTask(true);setTask_Menu(null);}}>Edit Task</button>
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>handleChangeStatus(event.id,"progress")}>Change Status</button>
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>{SetSelectedDeleteTask(event.id);SetDeleteConfirm(true);setTask_Menu(null);}}>Delete Task</button>
                                                    </div>
                                        )}
                                        <div className="flex justify-between items-center">
                                            <h5 className={event.difficulty==="Hard"?"bg-red-400 glass_effect w-20 text-center text-black max-sm:w-15":event.difficulty=="Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black max-sm:w-15":"bg-green-400 glass_effect w-20 text-center text-black max-sm:w-15"}>{event.difficulty}</h5>
                                            <h5 className="text-text-secondary max-sm:text-xs">{event.due_date}</h5>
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
                                    <div   key={event.id} className="bg-black relative rounded-2xl p-5 flex flex-col gap-5 max-sm:p-2">
                                        <div className="flex  justify-between">
                                            <h3>{event.title}</h3>
                                            <div className="glass_effect cursor-pointer flex justify-center items-center p-0.5">
                                                <button onClick={()=>setTask_Menu(Task_Menu===event.id?null:event.id)}><MoreVertical size={25}/></button>
                                            </div>
                                        </div>
                                        {Task_Menu===event.id&&(
                                                    <div className="absolute right-0 top-15 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=> { SetSelectedTask(event.id); SetNewTaskData({Info: event.title,Level: event.difficulty,date: event.due_date,status: event.status,project: event.project_id || ""});SetEditMode(true);SetNewTask(true);setTask_Menu(null);}}>Edit Task</button>
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>handleChangeStatus(event.id,"done")}>Change Status</button>
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={() => {SetSelectedDeleteTask(event.id);SetDeleteConfirm(true);setTask_Menu(null);}}>Delete Task</button>
                                                    </div>
                                        )}
                                        <div className="flex justify-between">
                                            <h5 className={event.difficulty==="Hard"?"bg-red-400 glass_effect w-20 text-center text-black max-sm:w-15":event.difficulty=="Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black max-sm:w-15":"bg-green-400 glass_effect w-20 text-center text-black max-sm:w-15"}>{event.difficulty}</h5>
                                            <h5 className="text-text-secondary max-sm:text-xs">{event.due_date}</h5>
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
                                    <div  key={event.id} className="bg-black  relative rounded-2xl p-5 flex flex-col gap-5 max-sm:p-2">
                                        <div className="flex  justify-between">
                                            <h3>{event.title}</h3>
                                            <div className="glass_effect cursor-pointer flex justify-center items-center p-0.5">
                                                <button onClick={()=>setTask_Menu(Task_Menu===event.id?null:event.id)}><MoreVertical size={25}/></button>
                                            </div>
                                        </div>
                                        {Task_Menu===event.id&&(
                                                    <div className="absolute right-0 top-15 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=> { SetSelectedTask(event.id); SetNewTaskData({Info: event.title,Level: event.difficulty,date: event.due_date,status: event.status,project: event.project_id || ""});SetEditMode(true);SetNewTask(true);setTask_Menu(null);}}>Edit Task</button>
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={()=>handleChangeStatus(event.id,"todo")}>Change Status</button>
                                                        <button className="border p-0.5 rounded-sm hover_animation" onClick={() => {SetSelectedDeleteTask(event.id);SetDeleteConfirm(true);setTask_Menu(null);}}>Delete Task</button>
                                                    </div>
                                        )}
                                        <div className="flex justify-between">
                                            <h5 className={event.difficulty==="Hard"?"bg-red-400 glass_effect w-20 text-center text-black max-sm:w-15":event.difficulty=="Medium"?"bg-yellow-400 glass_effect w-20 text-center text-black max-sm:w-15":"bg-green-400 glass_effect w-20 text-center text-black max-sm:w-15"}>{event.difficulty}</h5>
                                            <h5 className="text-text-secondary max-sm:text-xs">{event.due_date}</h5>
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
                            <form className="glass_effect p-5 rounded-sm w-[50%] flex flex-col gap-5 max-sm:w-[90%]"  onSubmit={handleSubmit}>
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
                                        <option value="" className="bg-bg-main">No Project</option>
                                        {projects.map((project) => (
                                            <option key={project.id} value={project.id} className="bg-bg-main">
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
                                    <button className="bg-text-danger p-2 rounded-sm hover_animation" type="button" onClick={() => handleDeleteTask(SelectedDeleteTask)}>Delete</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <Side_bar/>
            <Footer/>
        </div>
    );
}

export default Tasks;