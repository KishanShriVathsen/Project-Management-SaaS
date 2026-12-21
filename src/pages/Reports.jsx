import Side_bar from "../components/Side_bar";
import { ChartNoAxesCombined,ArrowLeft,FolderKanban,ListChecks,Clock } from "lucide-react";
import {PieChart,Pie,Tooltip,ResponsiveContainer,Legend,BarChart,Bar,XAxis,YAxis,CartesianGrid,LabelList} from "recharts";
import { Label } from "recharts";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import Footer from "../components/footer";
function Reports(){
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    
    async function FetchReportData() {
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();
    
        if (userError || !user) {
           
            setLoading(false);
            return;
        }
    
        const { data: projectData, error: projectError } = await supabase
            .from("projects")
            .select("id, progress")
            .eq("user_id", user.id);
           
    
        const { data: taskData, error: taskError } = await supabase
            .from("tasks")
            .select("id, status, difficulty")
            .eq("user_id", user.id);
    
        if (projectError || taskError) {
           
            setLoading(false);
            return;
        }
    
        setProjects(projectData);
        setTasks(taskData);
        setLoading(false);
    }

useEffect(() => {
    FetchReportData();
}, []);
    const totalProjects = projects.length;

    const completedTasks = tasks.filter(task => task.status === "done").length;

    const pendingTasks = tasks.filter(task => task.status === "todo" || task.status === "progress").length;

    const totalTasks = tasks.length;

    const teamProductivity = totalTasks === 0? 0: Math.round((completedTasks / totalTasks) * 100);
    const details = [
    {
        name:"Total Project",
        Number:loading ? "..." : totalProjects,
        icons:FolderKanban
    },
    {
        name:"Complete Tasks",
        Number:loading ? "..." : completedTasks,
        icons:ListChecks
    },
    {
        name:"Task Completion Rate",
        Number:loading ? "..." : `${teamProductivity}%`,
        icons:ChartNoAxesCombined
    },
    {
        name:"Pending Tasks",
        Number:loading ? "..." : pendingTasks,
        icons:Clock
    }
];

    const completedProjects = projects.filter(project => project.progress === 100).length;
    const inProgressProjects = projects.filter(project=>project.progress>0&&project.progress<100).length;

    const planningProjects = projects.filter(project => project.progress === 0).length;

    const projectData = [
        { name: "Completed", value: completedProjects, fill: "#22C55E" },
        { name: "In Progress", value: inProgressProjects, fill: "#3B82F6" },
        { name: "Planning", value: planningProjects, fill: "#F59E0B" }
    ].filter(project => project.value > 0);
    const priorityData = [
        {
            priority: "Easy",
            tasks: tasks.filter(task => task.difficulty === "Easy").length
        },
        {
            priority: "Medium",
            tasks: tasks.filter(task => task.difficulty === "Medium").length
        },
        {
            priority: "Hard",
            tasks: tasks.filter(task => task.difficulty === "Hard").length
        }
    ];
    const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

    useEffect(()=>{
        const handleResize=()=>{
            setIsMobile(window.innerWidth < 640);
        };

        window.addEventListener("resize",handleResize);

        return()=>window.removeEventListener("resize",handleResize);
    }, []);
    

    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex-1">
            
                <Link to="/dashboard" className="flex items-center gap-2 mt-5 ">
                        <ArrowLeft size={25}/>
                        <p className="text-text-disabled">Back To DashBoard</p>
                </Link>
                <div className="ml-[20%] flex flex-col gap-5 p-5 max-sm:ml-5">
                <h1>Reports & Analytics</h1>

                <div className="grid grid-cols-4 gap-5 max-sm:grid max-sm:grid-cols-2">
                    {details.map((event,index)=>{
                        return(
                            <div key={index} className="glass_effect p-2 flex flex-col gap-3 justify-between">
                                <event.icons size={25} className="text-indigo-400" />
                                <h3>{event.name}</h3>
                                <h2>{event.Number}</h2>
                                <div className="flex gap-2 items-center">
                                    <ChartNoAxesCombined size={20} className="text-text-disabled"/>
                                    <p className="text-text-secondary">Live Data</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
                    <div className="grid grid-cols-[2fr_1fr] gap-5 max-sm:flex max-sm:flex-col">
                        <div>
                            <div className="glass_effect p-5 rounded-sm">
                                <h2 className="text-lg font-semibold text-gray-100 mb-5">Tasks By Difficulty</h2>
                                <div className="w-full h-75 flex justify-start">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={priorityData} margin={{ top: 20, right: 0, left: 0, bottom: 5 }}>

                                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                                            <XAxis dataKey="priority" stroke="#9CA3AF" />
                                            <YAxis stroke="#9CA3AF" allowDecimals={false} />
                                            <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px", color: "#F9FAFB" }}/>
                                            <Bar dataKey="tasks" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={45} >
                                                <LabelList dataKey="tasks" position="top" fill="#F9FAFB" fontSize={12} />
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>

                                </div>
                
                            </div>
                
                        </div>
                        <div className="glass_effect p-2">
                            <h2 className="text-lg font-semibold mb-5">
                                Project Overview
                            </h2>
                                <div className="w-full h-75">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            {loading ? (<p>Loading projects...</p>) : totalProjects === 0 ? (
                                            <p className="text-center text-text-secondary mt-20">
                                                No projects available. Create your first project!
                                            </p>
                                        ) : (
                                            <Pie data={projectData} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={isMobile ?45:65} outerRadius={isMobile ?65:105} label={({ cx, cy, midAngle, percent }) => {
                                                    const RADIAN = Math.PI / 180;
                                                    const radius = (65 + 105) / 2;
                                                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                                                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                                                    return (
                                                        <text x={x} y={y} fill="#FFFFFF" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight="600" > {(percent * 100).toFixed(0)}%</text>
                                                    );
                                                }}
                                                labelLine={false}>
                                                <Label content={({ viewBox }) => { const { cx, cy } = viewBox;
                                                    return ( 
                                                        <g> 
                                                            <text  x={cx}  y={cy - 5}  textAnchor="middle"  fill="#F9FAFB"  fontSize="24"  fontWeight="bold" > {totalProjects} </text> 
                                                            <text x={cx} y={cy + 17} textAnchor="middle" fill="#9CA3AF" fontSize="11" > Total Projects </text> 
                                                        </g>
                                                    );
                                                }}/>
                                            </Pie>
                                            )}
                                            <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px", color: "#F9FAFB" }} />
                                            <Legend position="bottom" iconType="circle" wrapperStyle={{ color: "#D1D5DB", fontSize: "13px" }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                    </div>
                                        
                </div>
            </div>
            <Side_bar/>
            <Footer/>
        </div>
    );
}

export default Reports;


