import Side_bar from "../components/Side_bar";
import { File,ChartNoAxesCombined,ArrowLeft } from "lucide-react";
import {PieChart,Pie,Cell,Tooltip,ResponsiveContainer,Legend,BarChart,Bar,XAxis,YAxis,CartesianGrid,LabelList} from "recharts";
import { Label } from "recharts";
import { Link } from "react-router-dom";
function Reports(){
    const details=[
        {
            name:"Total Project",
            Number:8,
            per:12
        },
        {
            name:"Complete Tasks",
            Number:3,
            per:0
        },
        {
            name:"Team Productivity",
            per:67
        },
        {
            name:"Pending Tasks",
            Number:5,
            per:12
        }
    ];

    const projectData = [
        { name: "Completed", value: 3, fill: "#22C55E" },
        { name: "In Progress", value: 2, fill: "#3B82F6" },
        { name: "Planning", value: 2, fill: "#F59E0B" },
        { name: "On Hold", value: 1, fill: "#6B7280" }
    ];
    const priorityData = [
        { priority: "High", tasks: 12 },
        { priority: "Medium", tasks: 18 },
        { priority: "Low", tasks: 8 }
    ];

    return(
        <>
            <Side_bar/>
            <Link to="/dashboard" className="flex items-center gap-2 mb-2 ">
                    <ArrowLeft size={25}/>
                    <p className="text-text-disabled">Back To DashBoard</p>
                </Link>
            <div className="ml-[20%] flex flex-col gap-5 p-5">
                <div className="flex justify-between items-center">
                    <h1>Reports & Analytics</h1>
                    <div className="glass_effect p-2"><h3>Last 30 Days</h3></div>
                </div>
                <div className="grid grid-cols-4 gap-5">
                    {details.map((event,index)=>{
                        return(
                            <div key={index} className="glass_effect p-2 flex flex-col gap-3 justify-between">
                                <File size={25}/>
                                <h3>{event.name}</h3>
                                <h2>{event.Number}</h2>
                                <div className="flex gap-2 items-center">
                                    <ChartNoAxesCombined size={20}/>
                                    <p className={event.per>0?"text-green-300":"text-red-300"}>{event.per}%</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
    
                    
                        <div className="grid grid-cols-[2fr_1fr] gap-5">
                            <div>
                                <div className="glass_effect p-5 rounded-sm">
    
                                    <h2 className="text-lg font-semibold text-gray-100 mb-5">Tasks By Priority</h2>
    
                                    <div className="w-full h-75">
    
                                        <ResponsiveContainer width="100%" height="100%">
    
                                            <BarChart data={priorityData} margin={{ top: 20, right: 15, left: 0, bottom: 5 }} >
                                            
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
    
                                                <Pie data={projectData} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={65} outerRadius={105} label={({ cx, cy, midAngle, percent }) => {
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
                                                                <text  x={cx}  y={cy - 5}  textAnchor="middle"  fill="#F9FAFB"  fontSize="24"  fontWeight="bold" > 8 </text> 
                                                                <text x={cx} y={cy + 17} textAnchor="middle" fill="#9CA3AF" fontSize="11" > Total Projects </text> 
                                                            </g>
                                                        );
                                                    }}/>
                                                </Pie>
    
                                                <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px", color: "#F9FAFB" }} />
    
                                                <Legend position="bottom" iconType="circle" wrapperStyle={{ color: "#D1D5DB", fontSize: "13px" }} />
    
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                        </div>
                    
            </div>

        </>
    );
}

export default Reports;


