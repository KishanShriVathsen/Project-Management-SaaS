import Side_bar from "../components/Side_bar";
import { Search,Bell,File,MoreVertical} from "lucide-react";
import { useState,useEffect} from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import Footer from "../components/footer";

function Project(){
    const [projects,SetProject]=useState([]);
    function FormatDate(date){
    if(!date) return "No Due Date";

    const [year,month,day] = date.split("-");

    return `${day}-${month}-${year}`;
}

    useEffect(()=>{
        async function FetchProjects() {
            const {data,error}=await supabase .from("projects") .select("*") .order("created_at", { ascending: false });
        
            if (error){
               
                return;
            }
        
            SetProject(data);
        }
        FetchProjects();
    },[]);
        

    const[NewProject,SetNewProject]=useState(
        {name:"",progress:0,description:"",due_date:""}
    );
    const[Form,SetForm]=useState(false);
    const[three_Dots,SetThree_Dots]=useState(null);
    const [EditMode,SetEditMode]=useState(false);
    const [SelectedProject,SetSelectedProject]=useState(null);
    const [DeleteIndex, SetDeleteIndex]=useState(null);

    async function handelSubmit(e) {
        e.preventDefault();

        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            
            return;
        }

        const Store_Project = {
            name: NewProject.name,
            progress: NewProject.progress,
            description: NewProject.description,
            due_date: NewProject.due_date
        };

        if (EditMode) {

            // UPDATE existing project
            const { data, error } = await supabase
                .from("projects")
                .update(Store_Project)
                .eq("id", SelectedProject)
                .eq("user_id", user.id)
                .select()
                .single();

            if (error) {
                
                return;
            }

            SetProject(prev =>
                prev.map(project =>
                    project.id === SelectedProject ? data : project
                )
            );

        } else {

            // INSERT new project
            const { data, error } = await supabase
                .from("projects")
                .insert([{ ...Store_Project, user_id: user.id }])
                .select()
                .single();

            if (error) {
                
                return;
            }

            SetProject(prev => [data, ...prev]);
        }

        SetNewProject({
            name: "",
            progress: 0,
            description: "",
            due_date: ""
        });

        SetEditMode(false);
        SetSelectedProject(null);
        SetForm(false);
    }
    async function handleDeleteProject() {

    // Get logged-in user
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            
            return;
        }

        // Delete from Supabase
        const { error } = await supabase
            .from("projects")
            .delete()
            .eq("id", DeleteIndex)
            .eq("user_id", user.id);

        if (error) {
            
            return;
        }

        // Update React UI
        SetProject(prev =>
            prev.filter(project => project.id !== DeleteIndex)
        );

        SetDeleteIndex(null);
    }
    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex-1">

           
            <div className="flex justify-center items-center mt-2  h-[10vh] max-sm:ml-5">
                    <div className="flex-3 flex justify-end max-sm:justify-start max-sm:p-2">
                        <input className="w-[70%] glass_effect p-2 rounded-sm  hover_animation max-sm:w-full " placeholder="Search Anything"/>
                    </div>
                    <div className="flex-1 flex justify-around h-full items-center max-sm:flex-2">
                        <Search size={30} className="hover_animation"/>
                        <Bell size={30} className="hover_animation"/>
                        <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h1>y</h1></div>
                    </div>
            </div>
            <div className="ml-[20%] flex flex-col gap-5 px-5 max-sm:ml-5">
                <div className="flex justify-between items-center gap-5">
                    <div>
                        <h1>Project</h1>
                        <p>Manage All Your Project In One Place</p>
                    </div>
                    <button onClick={() => { SetEditMode(false);  SetNewProject({ name: "", progress: 0, description: "", due_date: "" });SetForm(true); }} className="bg-text-accent p-2 rounded-sm hover_animation cursor-pointer flex i max-sm:p-1"><div className="flex"><p>+New</p><p>Project</p></div> </button>
                </div>
                {Form&&(
                    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

                        <form className="glass_effect p-5 rounded-sm flex flex-col gap-4 w-[50%] max-sm:w-[90%]" onSubmit={handelSubmit}>
                            <div className="flex justify-between">
                                 <h2>{EditMode?"Edit Project":"Create New Project"}</h2>
                                 <button className="bg-text-danger rounded-sm px-5 h-10 cursor-pointer hover_animation" type="button" onClick={()=>SetForm(false)}><h2>X</h2></button>
                            </div>
                            <div className="flex flex-col justify-center items-center gap-5">
                                <input type="text" placeholder="Enter Your New Project" required className="w-[90%]  glass_effect p-2 rounded-sm  hover_animation max-sm:w-full" value={NewProject.name} onChange={(e)=>SetNewProject({...NewProject,name:e.target.value})}/>
                                <input type="text" placeholder="Enter description About Project" required className="w-[90%]  glass_effect p-2 rounded-sm  hover_animation max-sm:w-full" value={NewProject.description} onChange={(e)=>SetNewProject({...NewProject,description:e.target.value})}/>
                                <div className="flex w-[90%] items-center justify-center gap-5">
                                    <label>Due Date:</label>
                                    <input type="date" placeholder="Enter Due Date" required className="w-[50%]  glass_effect p-2 rounded-sm  hover_animation max-sm:w-full" value={NewProject.due_date} onChange={(e)=>SetNewProject({...NewProject,due_date:e.target.value})}/>
                                    {EditMode && (
                                                    <div className="flex flex-col w-[90%] gap-2">
                                                        <label>Project Completion: {NewProject.progress}%</label>
                                                        <input type="range" min="0" max="100" value={NewProject.progress} onChange={(e)=>SetNewProject({...NewProject,progress: Number(e.target.value)})}className="w-full accent-indigo-500"/>
                                                    </div>
                                    )}
                                </div>
                                <button type="submit" className="bg-text-accent rounded-sm px-5 h-10"> {EditMode ? "Save Changes" : "Create Project"} </button>
                            </div>
                        </form>
                    </div>
                )}
                <div className="flex gap-5 max-sm:gap-1">
                    <div className="glass_effect p-2 rounded-sm"><h4 className="max-sm:text-xs">All({projects.length})</h4></div>
                    <div className="glass_effect p-2 rounded-sm"><h4 className="max-sm:text-xs">Active({projects.filter((e)=>e.progress>0&&e.progress<100).length})</h4></div>
                    <div className="glass_effect p-2 rounded-sm"><h4 className="max-sm:text-xs">Completed({projects.filter((e)=>e.progress===100).length})</h4></div>
                </div>


                <div className="grid grid-cols-3 gap-5 max-sm:grid-cols-1">
                    {DeleteIndex!==null&&(
                        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                            <div className="glass_effect p-6 rounded-lg flex flex-col gap-5 w-87.5">
                                <h2>Delete Project?</h2>
                                <p>Are you sure you want to delete this project?This action cannot be undone.</p>
                                <div className="flex justify-end gap-3">
                                    <button onClick={()=>SetDeleteIndex(null)} type="button" className="border p-2 rounded-sm" >Cancel</button>
                                    <button onClick={handleDeleteProject} className="bg-text-danger p-2 rounded-sm">Delete
                                    </button>
                                </div>
                            </div> 
                        </div>
                    )}
                    {projects.map((event,index)=>{
                    return(
                        <div key={event.id} className="glass_effect p-4 flex flex-col gap-5">
                            <div className="flex justify-between">
                                <File size={25}/>
                                <div onClick={()=>SetThree_Dots(three_Dots===index?null:index)}>
                                    <MoreVertical size={25}/>
                                </div>
                                {three_Dots===index&&(
                                    <div className="absolute right-0 top-8 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                        <Link to={`/Project_Details/${event.id}`} className="border p-0.5 rounded-sm hover_animation">View Project</Link>
                                        <button onClick={()=>{SetSelectedProject(event.id); SetNewProject({name: event.name,progress: event.progress,description: event.description,due_date: event.due_date});  SetEditMode(true); SetForm(true)}} className="border p-0.5 rounded-sm hover_animation">Edit Project</button>
                                        <button className="border p-0.5 rounded-sm hover_animation" type="button" onClick={()=>{SetDeleteIndex(event.id);SetThree_Dots(null);}}>Delete Project</button>
                                    </div>
                                )}
                            </div>
                            <Link to={`/Project_Details/${event.id}`}>
                                <div>
                                    <h2>{event.name}</h2>
                                    <p>{event.description}</p>
                                </div>
                                <div>
                                    <h3 className="flex justify-end px-5">{`${event.progress}%`}</h3>
                                    <div className="glass_effect w-full h-2 rounded-2xl overflow-hidden">
                                        <div className="bg-text-accent h-full rounded-2xl transition-all duration-500" style={{width:`${event.progress}%`}}>
                                        </div>
                                    </div>
                                    <p className="flex justify-end px-5">{FormatDate(event.due_date)}</p>
                                </div>
                            </Link>
                            
                        </div>
                    )
                })}
                </div>
            </div>
         </div>
        <Side_bar/>
        <Footer/>
    
        </div>
    );
}

export default Project


