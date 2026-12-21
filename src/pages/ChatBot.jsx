import Side_bar from "../components/Side_bar";
import bot from "../assets/bot.png";
import { useState ,useEffect} from "react";
import { SendHorizonal } from "lucide-react";
import Footer from "../components/footer";
import { supabase } from "../supabaseClient";
function ChatBot(){
    const[selectedProject,setSelectedProject]=useState("All Projects");
    const [projects, setProjects] = useState([]);
    const suggestions=selectedProject==="All Projects"?["Show My Tasks", "Summarize Workspace", "New Idea"]:["Show Project Tasks", "Summarize Project", "Project Suggestions"];
    const [selectSuggestions,SetselectSuggestions]=useState("");
    useEffect(() => {
    async function FetchProjects() {
        const { data, error } = await supabase
            .from("projects")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.log(error.message);
            return;
        }

        setProjects(data);
    }

    FetchProjects();
    }, []);
    async function handleSend() {
        const currentMessage=selectSuggestions.trim();
        if (!currentMessage||loading) return;
        const currentProject=projects.find((project)=>project.name===selectedProject);
        const projectContext=selectedProject==="All Projects"?projects:currentProject;
        // Get saved tasks from localStorage
        // Get saved tasks from Supabase
        const { data: allTasks, error: taskError } = await supabase
            .from("tasks")
            .select("*")
            .order("created_at", { ascending: false });

        if (taskError) {
            console.log("Task Fetch Error:", taskError.message);
            return;
        }
        
        // Get tasks based on selected project
        const taskContext =
            selectedProject==="All Projects"?allTasks:allTasks.filter(
                    (task) => task.project_id === currentProject?.id
                );
            // Display user's message
            setMessages(prev=>[...prev,{
                id: Date.now(),
                text: currentMessage,
                sender: "user"
            }]);

    SetselectSuggestions("");
    SetShow(false);
    setLoading(true);
    

    try {
        // Send message to our Vercel backend
        const response=await fetch("/api/chat",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                message:currentMessage,
                project:selectedProject,
                projectContext:projectContext,
                taskContext: taskContext
            })
        });

        const data=await response.json();

        if (!response.ok) {
            throw new Error(data.error||"Something went wrong");
        }

        // Display Gemini's response
        setMessages(prev=>[...prev,{
            id:Date.now()+1,
            text:data.reply,
            sender:"bot"
        }]);

    } 
    catch(error){
        
        setMessages(prev=>[...prev,{
            id:Date.now()+1,
            text:"Sorry, I couldn't generate a response. Please try again.",
            sender:"bot"
        }]);

    } 
    finally{
        setLoading(false);
    }
}

    const [messages,setMessages]=useState([]);
    const [loading, setLoading] = useState(false);
    const[show,SetShow]=useState(true);
    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex-1">
        
                <div className="h-[85vh]">
                    <div className="flex gap-5 w-full mt-5  justify-center px-2">
                                <h1>Ai Assistant</h1>
                                <select value={selectedProject} onChange={(e)=>setSelectedProject(e.target.value)} className="bg-bg-card h-10 p-2 rounded-sm">
                                    <option value="All Projects" className="bg-bg-card">All Projects</option>
                                    {projects.map((project,index)=>(
                                        <option key={index} value={project.name} className="bg-bg-card">
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                    <div className="ml-[20%] flex flex-col gap-5 p-5  min-h-screen relative max-sm:ml-5">
                        <div>
                                
                            {show &&(
                                <>
                                    <div className="glass_effect flex items-center mt-20 max-sm:flex-col max-sm:mt-0">
                                        <img src={bot} alt="bot" className="w-50" />
                                        <button>
                                            <h2 className="max-sm:text-sm">{selectedProject==="All Projects"?"Hi! Im your AI Assistant.I can help you manage projects, track tasks, and improve your productivity. What would you like to know":`I'm ready to help you with ${selectedProject}`}</h2>
                                        </button>
                                    </div>
                                    <div className="flex  justify-around mt-5  max-sm:gap-2 max-sm:text-center max-sm:grid max-sm:grid-cols-3">
                                        {suggestions.map((text,index)=>(
                                            <button key={index} onClick={()=>SetselectSuggestions(text)} className="bg-text-accent p-2 rounded-sm hover_animation cursor-pointer max-sm:p-1"><h2 className="max-sm:text-xs">{text}</h2></button>
                                        ))}
                                    </div>
                                </>  
                            )
                            }


                        </div>
                        <div className="flex flex-col gap-4 ">
                            {messages.map((event) => (
                                <div key={event.id}className={`${event.sender === "user"?"self-end bg-text-accent rounded-l-xl rounded-tr-xl":"self-start bg-bg-card rounded-r-xl rounded-tl-xl"} w-fit max-w-[70%] min-w-0 p-3 [overflow-wrap:anywhere]`}>
                                    <h5>{event.text}</h5>
                                </div>
                            ))}

                            {loading && (
                                <div className="self-start bg-bg-card p-3 rounded-r-xl rounded-tl-xl">
                                    <h5>Gemini is thinking...</h5>
                                </div>
                            )}
                        </div>
                        
                        <div className="mt-auto flex justify-center pb-35 gap-6 max-sm:gap-2">
                            <input className=" w-[90%] glass_effect p-2 rounded-sm  hover_animation " placeholder="Ask anything about your workspace..." value={selectSuggestions} onChange={(e) => SetselectSuggestions(e.target.value)}/>
                            <button onClick={handleSend} disabled={loading||!selectSuggestions.trim()} className="hover_animation cursor-pointer active:scale-80 disabled:opacity-50"><SendHorizonal size={35}/></button>
                        </div>
                    </div>
                </div>
           </div>
           <Side_bar/>
           <Footer/>
        </div>
    );
}

export default ChatBot;