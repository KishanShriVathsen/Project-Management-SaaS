import Side_bar from "../components/Side_bar"
import { File,Person,Database} from "lucide-react";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import Footer from "../components/footer";
function Project_Details(){
   
    const { id } = useParams();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("Overview");

    useEffect(()=>{
        async function FetchProject() {
            const {data,error}=await supabase.from("projects").select("*").eq("id", id).single();

            if (error) {
                console.log(error.message);
                setLoading(false);
                return;
            }
            setProject(data);
            setLoading(false);
        }
        FetchProject();
    }, [id]);
        // 1. Task states FIRST
    const [tasks, setTasks] = useState([]);
    const [taskLoading, setTaskLoading] = useState(true);

    // 2. Then fetch tasks
    useEffect(() => {
        async function FetchTasks() {
            const { data, error } = await supabase
                .from("tasks")
                .select("*")
                .eq("project_id", id)
                .order("created_at", { ascending: false });
                console.log("Current Project ID:", id);
                console.log("Task Fetch Error:", error);
                console.log("Fetched Tasks:", data);

            if (error) {
                console.log(error.message);
                setTaskLoading(false);
                return;
            }

            setTasks(data);
            console.log("Project Tasks:", data);
            setTaskLoading(false);
        }

        FetchTasks();
    }, [id]);
    
    if (loading) return <p>Loading project...</p>;

    if (!project) return <p>Project not found!</p>;
    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex-1">

                <div className="ml-[20%] flex flex-col gap-5 p-5 max-sm:ml-[34%]">
                    <div className="border-b-2">
                        <div className="flex gap-5 items-center">
                            <File size={100}/>
                            <div>
                                <h1>{project.name}</h1>
                                <p className="text-text-secondary">{project.description}</p>
                            </div> 
                        </div>
                        <div className="flex gap-5 my-5 max-sm:grid max-sm:grid-cols-2">
                            {["Overview", "Tasks", "Files", "Activity"].map((tab) => (
                                <button key={tab} onClick={() => setActiveTab(tab)} className={`p-2 rounded-sm ${activeTab === tab ? "bg-text-accent" : "glass_effect"} cursor-pointer hover_animation`}>{tab}</button>
                            ))}
                        </div>
                    </div>
                    {activeTab === "Overview" && (
                        <div className="grid grid-cols-[2fr_1fr] gap-5 max-sm:grid-cols-1">
                            <div className="glass_effect p-5 flex flex-col  justify-around gap-5">
                                <div>
                                    <h2>About Project</h2>
                                    <p className="text-text-secondary"> {project.description}</p>
                                </div>
                                <div>
                                    <div>
                                        <div>
                                            <Database/>
                                        </div>
                                        <div>
                                            <h3>Due Date</h3>
                                            <p className="text-text-secondary">{project.due_date}</p>
                                        </div>
                                    </div>
                    
                                    <div>
                                        <div>
                                            <Person/>
                                        </div>
                                        <div>
                                            <h3>Team</h3>
                                            <p className="text-text-secondary">5 Member</p>
                                        </div>
                                    </div>
                                </div>
                    
                                <div>
                                    <h3 className="flex justify-end px-5">	{project.progress}%</h3>
                                    <div className="glass_effect w-full h-2 rounded-2xl overflow-hidden">
                                            <div className="bg-text-accent h-full rounded-2xl transition-all duration-500" style={{width:`${project.progress}%`}}>

                                            </div>
                                    </div>
                                </div>
                            </div>
                    
                            <div className="glass_effect p-5 flex flex-col gap-5 max-sm:p-3">
                    
                                <h2>Project Member</h2>
                                <div className="flex items-center gap-5 justify-center">
                                    <div className="flex gap-2">
                                        <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation max-sm:w-10 max-sm:h-10"><h2>y</h2></div>
                                        <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation max-sm:w-10 max-sm:h-10"><h2>e</h2></div>
                                        <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation max-sm:w-10 max-sm:h-10"><h2>s</h2></div>
                                    </div>
                                <h2 className="text-text-disabled">+2</h2>
                                </div>
                                <div className=" flex justify-center mt-5">
                                    <button className="bg-text-accent p-2 rounded-sm w-50"><h3>Join Team</h3></button>
                                </div>
                                <div className=" flex flex-col gap-5">
                                    <h3 className="text-text-secondary">Tag</h3>
                                    <div className="grid grid-cols-3 h-10 gap-5 max-sm:grid-cols-[1fr_2fr_1fr]">
                                        <div className="bg-text-accent rounded-sm flex justify-center items-center max-sm:p-0.5"><p>React</p></div>
                                        <div className="bg-text-accent rounded-sm flex justify-center items-center max-sm:p-0.5"><p>Tailwind Css</p> </div>
                                        <div className="bg-text-accent rounded-sm flex justify-center items-center max-sm:p-0.5"><p>Next Js</p> </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    {/* Tasks Tab */}
                        {activeTab === "Tasks" && (
                            <div className="glass_effect p-5 flex flex-col gap-5">
                                <h2>Project Tasks</h2>
                                {taskLoading?(
                                    <p>Loading tasks...</p>
                                ) : tasks.length === 0 ? (
                                    <p className="text-text-secondary">No tasks found for this project.</p>
                                ) : (
                                    tasks.map((task) => (
                                        <div key={task.id} className="glass_effect p-4 rounded-sm">
                                            <h3>{task.title}</h3>
                                            <p className="text-text-secondary">
                                                Difficulty: {task.difficulty}
                                            </p>
                                            <p className="text-text-secondary">
                                                Status: {task.status}
                                            </p>
                                            <p className="text-text-secondary">
                                                Due Date: {task.due_date || "Not set"}
                                            </p>
                                        </div>
                                    ))
                                )}

                            </div>
                        )}
                </div>
            </div>
            <Side_bar/>
            <Footer/>
        </div>
        
    );
}

export default Project_Details;