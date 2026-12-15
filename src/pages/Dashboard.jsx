import Side_bar from "../components/Side_bar";
import { Search,Bell,ChartNoAxesCombined,FolderKanban,ListChecks,CircleCheck,Clock,CheckCircle,UserPlus,CalendarClock  } from "lucide-react";
import {LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer} from "recharts";
import { useEffect } from "react";
import { supabase } from "../supabaseClient";
import {useNavigate } from "react-router-dom";
function Dashboard(){
    const navigate=useNavigate();
    const chartData = [
        { day: "Mon", tasks: 5 },
        { day: "Tue", tasks: 8 },
        { day: "Wed", tasks: 4 },
        { day: "Thu", tasks: 10 },
        { day: "Fri", tasks: 7 },
        { day: "Sat", tasks: 12 },
        { day: "Sun", tasks: 9 }
    ];
    useEffect(()=>{
        async function checkSession(){
            const{data,error}=await supabase.auth.getSession();

            if(error){
                console.log(error.message);
                return error;
            }
            console.log(data.session);
            if(data.session) {
                console.log("User is logged in");
            }
            else{
                console.log("User is not logged in");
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
            <div>
                    <h1>Good Morning</h1>
                    <p className="text-text-secondary">Here's What's Happeening With  Your Project Today</p>
            </div>
            <div className="grid grid-cols-[2fr_2fr_2fr_2fr] gap-[2%]">
                <div className="glass_effect flex flex-col p-2">
                   <FolderKanban size={35} className="text-text-danger"/>
                   <h4 className="text-text-secondary">Total Project</h4>
                   <h2 className="text-text-normal">8</h2>
                   <div className="flex gap-[2%]">
                        <ChartNoAxesCombined size={20}/>
                        <p className="text-text-success">12%</p>
                   </div>
               </div>
               <div className="glass_effect flex flex-col p-2">
                   <ListChecks size={35} className="text-text-success"/>
                   <h4 className="text-text-secondary">Active Tasks</h4>
                   <h2 className="text-text-normal">8</h2>
                   <div className="flex gap-2">
                        <ChartNoAxesCombined size={20}/>
                        <p className="text-text-success">12%</p>
                   </div>
               </div>
               <div className="glass_effect flex flex-col p-2">
                   <CircleCheck size={35} className="text-text-warning"/>
                   <h4 className="text-text-secondary">Completed Tasks</h4>
                   <h2 className="text-text-normal">8</h2>
                   <div className="flex gap-[2%]">
                        <ChartNoAxesCombined size={20}/>
                        <p className="text-text-success">12%</p>
                   </div>
               </div>
               <div className="glass_effect flex flex-col p-2">
                   <Clock size={35} className="text-text-accent"/>
                   <h4 className="text-text-secondary">Overdue Tasks</h4>
                   <h2 className="text-text-normal">8</h2>
                   <div className="flex gap-[2%]">
                        <ChartNoAxesCombined size={20} />
                        <p className="text-text-success">12%</p>
                   </div>
               </div>
            </div>
            
        </div>

        <div className="grid grid-cols-[2fr_1fr] ml-[20%] mt-[1%] px-5 gap-2">
            <div className="glass_effect p-2">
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
                <div className="flex items-center gap-2">
                    <CheckCircle size={25} className="text-text-success"/>
                    <div>
                        <h4>You Completed UI Design</h4>
                        <p className="text-text-secondary">Dashboard Redesign</p>
                        <p className="text-text-disabled">2 hours ago</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <UserPlus  size={25} className="text-text-success"/>
                    <div>
                        <h4>New Team Member Added</h4>
                        <p className="text-text-secondary">Mobile App Development</p>
                        <p className="text-text-disabled">2 hours ago</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <CalendarClock   size={25} className="text-text-success"/>
                    <div>
                        <h4>Deadline Updated</h4>
                        <p className="text-text-secondary">Deadline Updated</p>
                        <p className="text-text-disabled">2 hours ago</p>
                    </div>
                </div>
            </div>
        </div>
        <Side_bar/>
    </>
    );
}

export default Dashboard;