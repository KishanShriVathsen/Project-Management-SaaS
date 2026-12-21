import Side_bar from "../components/Side_bar";
import { Search,Bell,ChartNoAxesCombined,FolderKanban,ListChecks,CircleCheck,Clock,CheckCircle} from "lucide-react";
import {LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer} from "recharts";
import { useEffect,useState } from "react";
import { supabase } from "../supabaseClient";
import {useNavigate } from "react-router-dom";
import Footer from "../components/footer";
function Dashboard(){
    const navigate=useNavigate();
    const [chartData, setChartData] = useState([]);
    const [recentActivity, setRecentActivity] = useState([]);
    const [activeTaskGrowth, setActiveTaskGrowth] = useState(0);
    const [projectGrowth, setProjectGrowth] = useState(0);
    const [completedTaskGrowth, setCompletedTaskGrowth] = useState(0);
    const [completedPercentage, setCompletedPercentage] = useState(0);
    const [stats, setStats] = useState({
        totalProjects: 0,
        activeTasks: 0,
        completedTasks: 0,
        overdueTasks: 0
    });
    const currentHour = new Date().getHours();

    const greeting =currentHour< 12 ? "Good Morning" : currentHour < 17 ? "Good Afternoon" : currentHour < 21 ? "Good Evening" : "Good Night";

    async function FetchDashboardData() {
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            
            return;
        }

        const today = new Date().toISOString().split("T")[0];

        const { count: projectCount, error: projectError } =
            await supabase
                .from("projects")
                .select("*", { count: "exact", head: true })
                .eq("user_id", user.id);
                // Calculate this week's and last week's dates
                const now = new Date();

                const monday = new Date(now);
                const day = now.getDay();

                monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
                monday.setHours(0, 0, 0, 0);

                const lastMonday = new Date(monday);
                lastMonday.setDate(monday.getDate() - 7);

                // Fetch projects created this week
                const { count: thisWeekProjects } = await supabase
                    .from("projects")
                    .select("*", { count: "exact", head: true })
                    .eq("user_id", user.id)
                    .gte("created_at", monday.toISOString());

                // Fetch projects created last week
                const { count: lastWeekProjects } = await supabase
                    .from("projects")
                    .select("*", { count: "exact", head: true })
                    .eq("user_id", user.id)
                    .gte("created_at", lastMonday.toISOString())
                    .lt("created_at", monday.toISOString());

                // Calculate percentage growth
                let growth = 0;

                if (lastWeekProjects > 0) {
                    growth = ((thisWeekProjects - lastWeekProjects) / lastWeekProjects) * 100;
                } else if (thisWeekProjects > 0) {
                    growth = 100;   
                }

                setProjectGrowth(Math.round(growth));

        const { data: taskData, error: taskError } =
            await supabase
                .from("tasks")
                .select("id,title, status, due_date, created_at")
                .eq("user_id", user.id);

        if (projectError || taskError) {
      
            return;
        }
        const active = taskData.filter(
        task => task.status === "todo" || task.status === "progress"
        ).length;

        const completed = taskData.filter(
            task => task.status === "done"
        ).length;
        // Get active tasks created this week
        const thisWeekActiveTasks = taskData.filter(task => {
            const createdDate = new Date(task.created_at);
        
            return (
                createdDate >= monday &&
                (task.status === "todo" || task.status === "progress")
            );
        }).length;
        // Get active tasks created last week
        const lastWeekActiveTasks = taskData.filter(task => {
            const createdDate = new Date(task.created_at);
        
            return (
                createdDate >= lastMonday &&
                createdDate < monday &&
                (task.status === "todo" || task.status === "progress")
            );
        }).length;
        let activeGrowth = 0;

        if (lastWeekActiveTasks > 0) {
            activeGrowth =
                ((thisWeekActiveTasks - lastWeekActiveTasks) /
                lastWeekActiveTasks) * 100;
        } else if (thisWeekActiveTasks > 0) {
            activeGrowth = 100;
        }
        // Completed tasks created this week
        const thisWeekCompletedTasks = taskData.filter(task => {
            const createdDate = new Date(task.created_at);
        
            return (
                createdDate >= monday &&
                task.status === "done"
            );
        }).length;

        // Completed tasks created last week
        const lastWeekCompletedTasks = taskData.filter(task => {
            const createdDate = new Date(task.created_at);
        
            return (
                createdDate >= lastMonday &&
                createdDate < monday &&
                task.status === "done"
            );
        }).length;
        const totalTasks = taskData.length;

        const percentage = totalTasks > 0? Math.round((completed / totalTasks) * 100): 0;

        setCompletedPercentage(percentage);

        // Calculate growth
        let completedGrowth = 0;

        if (lastWeekCompletedTasks > 0) {
            completedGrowth =
                ((thisWeekCompletedTasks - lastWeekCompletedTasks) /
                lastWeekCompletedTasks) * 100;
        } else if (thisWeekCompletedTasks > 0) {
            completedGrowth = 100;
        }

        setCompletedTaskGrowth(Math.round(completedGrowth));

        setActiveTaskGrowth(Math.round(activeGrowth));

        // Weekly chart calculation
        const todayDate = new Date();
        const dayOfWeek = todayDate.getDay();

        const projectWeekMonday = new Date(todayDate);

        projectWeekMonday.setDate(
            todayDate.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1)
        );

        projectWeekMonday.setHours(0, 0, 0, 0);
        const weeklyData=Array.from({length: 7},(_,index)=>{
            const date=new Date(projectWeekMonday);
            date.setDate(projectWeekMonday.getDate() + index);

            const dateString=[
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, "0"),
                String(date.getDate()).padStart(2, "0")
            ].join("-");

            const count=taskData.filter(task=>task.created_at?.startsWith(dateString)).length;

            return {
                day: date.toLocaleDateString("en-US", { weekday: "short" }),
                tasks: count
            };
        });

        setChartData(weeklyData);
        const recentTasks=[...taskData].sort((a, b)=>new Date(b.created_at)-new Date(a.created_at)).slice(0, 3);

    setRecentActivity(recentTasks);

        const overdue=taskData.filter(task=>task.due_date&&task.due_date<today && task.status !=="done").length;

        setStats({
            totalProjects: projectCount ?? 0,
            activeTasks: active,
            completedTasks: completed,
            overdueTasks: overdue
        });
    }
        useEffect(()=>{
            async function checkSession(){
                const{data,error}=await supabase.auth.getSession();

                if(error){
                  
                    return error;
                }
              
                if(data.session) {
                 
                    await FetchDashboardData();
                }
                else{
               
                    navigate("/");
                }
            }
            const {data:{subscription}}=
            supabase.auth.onAuthStateChange((event,session)=>{
                if(event==="SIGNED_OUT" || session==null){
                    navigate("/");
                }
            });

            checkSession();
            return () => {
                subscription.unsubscribe();
            };

        },[navigate]);
        return(
            <div className="min-h-screen">
            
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
                <div>
                       <h1>{greeting}</h1>
                        <p className="text-text-secondary">Here's What's Happeening With  Your Project Today</p>
                </div>
                <div className="grid grid-cols-[2fr_2fr_2fr_2fr] gap-[2%] max-sm:grid-cols-2 ">
                    <div className="glass_effect flex flex-col p-2">
                       <FolderKanban size={35} className="text-text-danger"/>
                       <h4 className="text-text-secondary">Total Project</h4>
                       <h2 className="text-text-normal">{stats.totalProjects}</h2>
                       <div className="flex gap-[2%]">
                            <ChartNoAxesCombined size={20}/>
                            <p className={projectGrowth >= 0 ? "text-text-success" : "text-text-danger"}>{projectGrowth > 0 ? "+" : ""}{projectGrowth}%</p>
                       </div>
                   </div>
                   <div className="glass_effect flex flex-col p-2">
                       <ListChecks size={35} className="text-text-success"/>
                       <h4 className="text-text-secondary">Active Tasks</h4>
                       <h2 className="text-text-normal">{stats.activeTasks}</h2>
                       <div className="flex gap-2">
                            <ChartNoAxesCombined size={20}/>
                            <p className={activeTaskGrowth >= 0 ? "text-text-success" : "text-text-danger"}>{activeTaskGrowth > 0 ? "+" : ""}{activeTaskGrowth}%</p>
                       </div>
                   </div>
                   <div className="glass_effect flex flex-col p-2">
                        <CircleCheck size={35} className="text-text-warning"/>
                        <h4 className="text-text-secondary">Completed Tasks</h4>
                        <h2 className="text-text-normal">{stats.completedTasks}</h2>

                        <p className="text-text-success">
                            {completedPercentage}% completed
                        </p>
                    </div>
                   <div className="glass_effect flex flex-col p-2">
                       <Clock size={35} className="text-text-accent"/>
                       <h4 className="text-text-secondary">Overdue Tasks</h4>
                       <h2 className="text-text-normal">{stats.overdueTasks}</h2>
                   </div>
                </div>

            </div>

            <div className="grid grid-cols-[2fr_1fr] ml-[20%] mt-[1%] px-5 gap-2 max-sm:grid-cols-1 max-sm:mt-10 max-sm:ml-5">
                <div className="glass_effect p-2 max-sm:p-0">
                    <div className="flex justify-between items-center">
                        <h1>OverView</h1>
                        <h3>This Week</h3>
                    </div>
                    <div className="flex justify-center items-center">

                        <div className="w-full h-65 min-w-0">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                              <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="#374151"
                              />

                              <XAxis
                                dataKey="day"
                                stroke="#9CA3AF"
                              />

                              <YAxis stroke="#9CA3AF" />

                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "#1F2937",
                                  border: "1px solid #374151",
                                  borderRadius: "8px",
                                  color: "#F9FAFB"
                                }}
                              />
                              <Line
                                type="monotone"
                                dataKey="tasks"
                                stroke="#818CF8"
                                strokeWidth={3}
                                dot={{ r: 4, fill: "#818CF8" }}
                                activeDot={{ r: 7 }}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>

                    </div>
                </div>
                <div className="glass_effect p-2 flex flex-col  gap-5">
                    <div className="flex justify-between items-center">
                        <h2>Recent Activity</h2>
                        <h3>view All</h3>
                    </div>
                    {recentActivity.length === 0 ? (
                        <p className="text-text-secondary">No recent activity yet.</p>) : (
                        recentActivity.map((task) => (
                            <div key={task.id} className="flex items-center gap-2">
                                <CheckCircle size={25} className="text-text-success" />
                        
                                <div>
                                    <h4>{task.title}</h4>
                        
                                    <p className="text-text-secondary">
                                        Status: {task.status}
                                    </p>
                        
                                    <p className="text-text-disabled">
                                        {new Date(task.created_at).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}              
                </div>  
            </div>
            <Side_bar/>
            <Footer/>
        </div>
        );
}

export default Dashboard;