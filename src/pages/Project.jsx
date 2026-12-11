import Side_bar from "../components/Side_bar";
import { Search,Bell,File,MoreVertical} from "lucide-react";
import { useState,useEffect} from "react";
import { Link } from "react-router-dom";

function Project(){
    const [projects,SetProject] = useState(()=>{
        const savedProjects = localStorage.getItem("projects");
        return savedProjects?JSON.parse(savedProjects):[
            {name:"Project A",progress:70,description:"Build A Morden Website Which Should Be Heplful For Real Time Solution",Due_Date:"2026-06-01"},
            {name:"Project B",progress:40,description:"Build A Morden Website Which Should Be Heplful For Real Time Solution",Due_Date:"2026-06-01"},
            {name:"Project C",progress:90,description:"Build A Morden Website Which Should Be Heplful For Real Time Solution",Due_Date:"2026-06-01"},
            {name:"Project D",progress:20,description:"Build A Morden Website Which Should Be Heplful For Real Time Solution",Due_Date:"2026-06-01"}
        ]
    })
    useEffect(()=>{
        localStorage.setItem("projects", JSON.stringify(projects));
    },[projects]);
        

    const[NewProject,SetNewProject]=useState(
        {name:"",progress:0,description:"",Due_Date:""}
    );
    const[Form,SetForm]=useState(false);
    const[three_Dots,SetThree_Dots]=useState(null);
    const [EditMode,SetEditMode]=useState(false);
    const [SelectedProject,SetSelectedProject]=useState(null);
    const [SelectedIndex, SetSelectedIndex]=useState(null);
    const [DeleteIndex, SetDeleteIndex]=useState(null);

    function handelSubmit(e){
        e.preventDefault();
        const Store_Project={name:NewProject.name,progress:NewProject.progress,description:NewProject.description,Due_Date:NewProject.Due_Date};
        if(EditMode){
            SetProject(prev=>prev.map((project,index)=>index===SelectedIndex?Store_Project:project));
        }
        else {
            SetProject(prev=>[...prev,Store_Project]);
        }

        SetNewProject({name:"",progress:NewProject.progress,description:"", Due_Date:""});
        SetEditMode(false);
        SetSelectedIndex(null);
        SetForm(false);
        }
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
                <button onClick={() => { SetEditMode(false); SetSelectedIndex(null); SetNewProject({ name: "", progress: 0, description: "", Due_Date: "" });SetForm(true); }} className="bg-text-accent p-2 rounded-sm hover_animation cursor-pointer">+New Project </button>
            </div>
            {Form&&(
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 ">

                    <form className="glass_effect p-5 rounded-sm flex flex-col gap-4 w-[50%]" onSubmit={handelSubmit}>
                        <div className="flex justify-between">
                             <h2>{EditMode?"Edit Project":"Create New Project"}</h2>
                             <button className="bg-text-danger rounded-sm px-5 h-10 cursor-pointer hover_animation" type="button" onClick={()=>SetForm(false)}><h2>X</h2></button>
                        </div>
                        <div className="flex flex-col justify-center items-center gap-5">
                            <input type="text" placeholder="Enter Your New Project" required className="w-[90%]  glass_effect p-2 rounded-sm  hover_animation" value={NewProject.name} onChange={(e)=>SetNewProject({...NewProject,name:e.target.value})}/>
                            <input type="text" placeholder="Enter description About This Project" required className="w-[90%]  glass_effect p-2 rounded-sm  hover_animation" value={NewProject.description} onChange={(e)=>SetNewProject({...NewProject,description:e.target.value})}/>
                            <div className="flex w-[90%] items-center justify-center gap-5">
                                <label>Due Date:</label>
                                <input type="date" placeholder="Enter Due Date" required className="w-[50%]  glass_effect p-2 rounded-sm  hover_animation" value={NewProject.Due_Date} onChange={(e)=>SetNewProject({...NewProject,Due_Date:e.target.value})}/>
                            </div>
                            <button type="submit" className="bg-text-accent rounded-sm px-5 h-10"> {EditMode ? "Save Changes" : "Create Project"} </button>
                        </div>
                    </form>
                </div>
            )}
            <div className="flex gap-5">
                <div className="glass_effect p-2 rounded-sm"><h4>All({projects.length})</h4></div>
                <div className="glass_effect p-2 rounded-sm"><h4>Active({projects.filter((e)=>e.progress>0&&e.progress<100).length})</h4></div>
                <div className="glass_effect p-2 rounded-sm"><h4>Completed({projects.filter((e)=>e.progress===100).length})</h4></div>
            </div>

            
            <div className="grid grid-cols-3 gap-5">
                {DeleteIndex!==null&&(
                    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
                        <div className="glass_effect p-6 rounded-lg flex flex-col gap-5 w-87.5">
                            <h2>Delete Project?</h2>
                            <p>Are you sure you want to delete this project?This action cannot be undone.</p>
                            <div className="flex justify-end gap-3">
                                <button onClick={()=>SetDeleteIndex(null)} type="button" className="border p-2 rounded-sm" >Cancel</button>
                                <button onClick={()=>{SetProject(prev=>prev.filter((project,index)=>index!==DeleteIndex));SetDeleteIndex(null);}}className="bg-text-danger p-2 rounded-sm" >Delete</button>
                            </div>
                        </div>
                    </div>
                )}
                {projects.map((event,index)=>{
                return(
                    <div key={index} className="glass_effect p-4 flex flex-col gap-5">
                        <div className="flex justify-between">
                            <File size={25}/>
                            <div className="border" onClick={()=>SetThree_Dots(three_Dots===index?null:index)}>
                                <MoreVertical size={25}/>
                            </div>
                            {three_Dots===index&&(
                                <div className="absolute right-0 top-8 bg-black p-3 rounded-md z-20 flex flex-col gap-5">
                                    <Link to="/Project_Details" className="border p-0.5 rounded-sm hover_animation">View Project</Link>
                                    <button onClick={()=>{SetSelectedIndex(index); SetNewProject({name: event.name,progress: event.progress,description: event.description,Due_Date: event.Due_Date});  SetEditMode(true); SetForm(true)}} className="border p-0.5 rounded-sm hover_animation">Edit Project</button>
                                    <button className="border p-0.5 rounded-sm hover_animation" type="button" onClick={()=>{SetDeleteIndex(index);SetThree_Dots(null);}}>Delete Project</button>
                                </div>
                            )}
                        </div>
                        <Link to="/Project_Details">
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
                                <p className="flex justify-end px-5">{event.Due_Date}</p>
                            </div>
                        </Link>
                        
                    </div>
                )
            })}
            </div>
        </div>
        <Side_bar/>
        </>
    );
}

export default Project