import { Link } from "react-router-dom";
import Side_bar from "../components/Side_bar";
import { ArrowLeft,MoreVertical} from "lucide-react";
function Team(){
    const team_details=[
        {
            name:"Project A",
            Role:"FrontEnd Developer",
            Gamil:"Project_A@gamil.com"
        },
        {
            name:"Project B",
            Role:"BackEnd Developer",
            Gamil:"Project_B@gamil.com"
        },
        {
            name:"Project C",
            Role:"Senior Developer",
            Gamil:"Project_C@gamil.com"
        },
        {
            name:"Project D",
            Role:"Team Lead",
            Gamil:"Project_D@gamil.com"
        }
    ];
    return(
        <>
            <div className="flex justify-between ">
                <Link to="/dashboard" className="flex items-center gap-2 mb-2 ">
                    <ArrowLeft size={25}/>
                    <p className="text-text-disabled">Back To DashBoard</p>
                </Link>
                <div className="mt-2">
                    <button className="bg-text-accent p-2 rounded-sm">+ Invite Member</button>
                </div>
            </div>
    
            <div className="p-5 grid grid-cols-3 ml-[20%] gap-2 ">
                {team_details.map((event,index)=>{
                    return(
                        <div key={index} className="glass_effect p-5 flex flex-col gap-5 w-[80%]">
                            <div className="flex justify-between">
                                <div className="w-20 h-20 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h2>{event.name.charAt(index)}</h2></div>
                                <MoreVertical/>
                            </div>
                            <h2>{event.name}</h2>
                            <h4>{event.Role}</h4>
                            <h4>{event.Gamil}</h4>
                        </div>
                    );
                })}
                <div className="glass_effect p-5 flex flex-col gap-5 w-[80%]">
                    <div className="flex justify-end">
                        <MoreVertical/>
                    </div>
                    <p className="text-9xl flex justify-center items-center text-text-disabled cursor-pointer">+</p>
                </div>
            </div>
            <Side_bar/>

        </>
    );
}

export default Team;