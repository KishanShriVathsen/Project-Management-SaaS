import { Link } from "react-router-dom";
import Side_bar from "../components/Side_bar";
import { ArrowLeft,MoreVertical} from "lucide-react";
import { useState } from "react";
function Team(){
    const [teamDetails,setTeamDetails]=useState([
        {
            id:1,
            name:"Project A",
            Role:"FrontEnd Developer",
            Gamil:"Project_A@gmail.com"
        },
        {
            id:2,
            name:"Project B",
            Role:"BackEnd Developer",
            Gamil:"Project_B@gmail.com"
        },
        {
            id:3,
            name:"Project C",
            Role:"Senior Developer",
            Gamil:"Project_C@gmail.com"
        },
        {
            id:4,
            name:"Project D",
            Role:"Team Lead",
            Gamil:"Project_D@gmail.com"
        }
    ]);
    const [NewMemberData, SetNewMemberData] = useState({
        name: "",
        Role: "",
        Gamil: ""
    });
    const[newMember,SetNewMember]=useState(false);
    function handleAddMember(e){
        e.preventDefault();

        const newMember={
            ...NewMemberData,
            id: Date.now()
        };

        setTeamDetails(prev=>[...prev, newMember]);

        SetNewMemberData({
            name: "",
            Role: "",
            Gamil: ""
        });

        SetNewMember(false);
    }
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
    
            <div className="p-5 grid grid-cols-3 ml-[20%] gap-5 ">
                {teamDetails.map((event,index)=>{
                    return(
                        <div key={index} className="glass_effect p-5 flex flex-col gap-5 w-[90%] hover_animation">
                            <div className="flex justify-between">
                                <div className="w-20 h-20 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h2>{event.name.charAt(index)}</h2></div>
                                <MoreVertical/>
                            </div>
                            <h2>{event.name}</h2>
                            <h5>{event.Role}</h5>
                            <h5>{event.Gamil}</h5>
                        </div>
                    );
                })}
                <div className="glass_effect p-5 flex flex-col gap-5 w-[90%] cursor-pointer hover_animation" onClick={()=>SetNewMember(true)}>
                    <div className="flex justify-end">
                        <MoreVertical/>
                    </div>
                    <p className="text-9xl flex justify-center items-center text-text-disabled cursor-pointer">+</p>
                </div>
            </div>

            {newMember&&(
                <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"> 
                    <form className="glass_effect p-5 rounded-sm w-[50%] flex flex-col gap-5" onSubmit={handleAddMember}>
                        <div className="flex justify-between items-center">
                            <h2>Add New Member</h2>
                            <button className="bg-text-danger rounded-sm px-5 h-10 cursor-pointer hover_animation" type="button" onClick={()=>SetNewMember(false)}><h2>X</h2></button>
                        </div>
                        <div className="w-full flex flex-col gap-5">
                            <input type="text" placeholder="Member Name" required className="glass_effect p-2 rounded-sm hover_animation" value={NewMemberData.name} onChange={(e)=>SetNewMemberData({...NewMemberData,name:e.target.value})}/>
                            <input  required placeholder="Enter Role" type="text" className="glass_effect p-2 rounded-sm hover_animation" value={NewMemberData.Role} onChange={(e)=>SetNewMemberData({...NewMemberData,Role:e.target.value})}/>
                            <input  required placeholder="Enter Gmail Id" type="email" className="glass_effect p-2 rounded-sm hover_animation" value={NewMemberData.Gamil} onChange={(e)=>SetNewMemberData({...NewMemberData,Gamil:e.target.value})}/>
                            <button type="submit" required className="bg-text-accent rounded-sm px-5 h-10 hover_animation cursor-pointer">Add</button>
                        </div>
                    </form>
                </div>
            )}
            <Side_bar/>

        </>
    );
}

export default Team;