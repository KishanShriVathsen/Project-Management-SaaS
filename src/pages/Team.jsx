import { Link } from "react-router-dom";
import Side_bar from "../components/Side_bar";
import { ArrowLeft,MoreVertical} from "lucide-react";
import { useState,useEffect} from "react";
import { supabase } from "../supabaseClient";
import Footer from "../components/footer";
function Team(){
    const [teamDetails,setTeamDetails]=useState([]);
    const [NewMemberData, SetNewMemberData] = useState({
        name: "",
        role: "",
        email: ""
    });
    const[newMember,SetNewMember]=useState(false);
   async function handleAddMember(e) {
    e.preventDefault();

    const { data: { user }, error: userError } =
        await supabase.auth.getUser();

    if (userError || !user) {
       
        return;
    }

    const { error } = await supabase
        .from("team_members")
        .insert([
            {
                user_id: user.id,
                name: NewMemberData.name,
                role: NewMemberData.role,
                email: NewMemberData.email
            }
        ]);

    if (error) {
        
        return;
    }

    await FetchTeamMembers();

    SetNewMemberData({
        name: "",
        role: "",
        email: ""
    });

    SetNewMember(false);
}
    async function handleDeleteMember(memberId) {
        const { error } = await supabase
            .from("team_members")
            .delete()
            .eq("id", memberId);

        if (error) {
            
            return;
        }

        await FetchTeamMembers();
    }
    const [MemberMenu, setMemberMenu]=useState(null);
    const [EditMode,SetEditMode]=useState(false);
    const [SelectedMember,SetSelectedMember]=useState(null);

    async function handleEditMember(e) {
        e.preventDefault();

        const { error } = await supabase
            .from("team_members")
            .update({
                name: NewMemberData.name,
                role: NewMemberData.role,
                email: NewMemberData.email
            })
            .eq("id", SelectedMember);

        if (error) {
            
            return;
        }

        await FetchTeamMembers();

        SetNewMemberData({
            name: "",
            role: "",
            email: ""
        });

        SetEditMode(false);
        SetSelectedMember(null);
        SetNewMember(false);
    }

    async function FetchTeamMembers() {
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
           
            return;
        }

        const { data, error } = await supabase
            .from("team_members")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            
            return;
        }

        setTeamDetails(data);
    }
    useEffect(()=>{
        FetchTeamMembers();
    },[]);
    return(
        <div className="min-h-screen flex flex-col">
            <div className="flex-1">
                <div className="flex justify-between max-sm:mt-3 max-sm:p-2">
                    <Link to="/dashboard" className="flex items-center gap-2 mb-2 ">
                        <ArrowLeft size={25}/>
                        <p className="text-text-disabled">Back To DashBoard</p>
                    </Link>
                    <div className="mt-2">
                        <button className="bg-text-accent p-2 rounded-sm">+ Invite Member</button>
                    </div>
                </div>
        
                <div className="p-5 grid grid-cols-3 ml-[20%] gap-5  max-sm:flex max-sm:flex-col max-sm:items-center max-sm:ml-[34%] max-sm:p-2">
                    {teamDetails.map((event,index)=>{
                        return(
                            <div key={event.id} className="glass_effect p-5 flex flex-col gap-5 w-[90%] hover_animation relative">
                                <div className="flex justify-between">
                                    <div className="w-20 h-20 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h2>{event.name.charAt(0).toUpperCase()}</h2></div>
                                    <button className="glass_effect p-0.5 h-8 cursor-pointer" onClick={()=>setMemberMenu(MemberMenu === event.id ? null : event.id)}><MoreVertical/></button>
                                    {MemberMenu===event.id&&(
                                        <div className="bg-black p-2 rounded-sm absolute top-15 right-2 flex flex-col gap-2">
                                            <button className="border rounded-sm p-1 hover_animation cursor-pointer" onClick={()=>{ handleDeleteMember(event.id);setMemberMenu(null);}}><p>Delete Member</p></button>
                                            <button className="border rounded-sm p-1 hover_animation cursor-pointer" onClick={()=>{SetSelectedMember(event.id);SetNewMemberData({name: event.name,role: event.role,email: event.email});SetEditMode(true);SetNewMember(true);setMemberMenu(null);}}><p>Edit Member</p></button>
                                        </div>
                                    )}
                                </div>
                                <h2>{event.name}</h2>
                                <h5>{event.role}</h5>
                                <h5>{event.email}</h5>
                            </div>
                        );
                    })}
                    <div className="glass_effect p-5 flex flex-col gap-5 w-[90%] cursor-pointer hover_animation justify-center items-center" onClick={()=>SetNewMember(true)}>
                        <p className="text-9xl flex justify-center items-center text-text-disabled cursor-pointer">+</p>
                    </div>
                </div>

                {newMember&&(
                    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"> 
                        <form className="glass_effect p-5 rounded-sm w-[50%] flex flex-col gap-5 max-sm:w-[90%]" onSubmit={EditMode?handleEditMember:handleAddMember}>
                            <div className="flex justify-between items-center">
                                <h2>{EditMode ? "Edit Member" : "Add New Member"}</h2>
                                <button className="bg-text-danger rounded-sm px-5 h-10 cursor-pointer hover_animation" type="button" onClick={()=>SetNewMember(false)}><h2>X</h2></button>
                            </div>
                            <div className="w-full flex flex-col gap-5">
                                <input type="text" placeholder="Member Name" required className="glass_effect p-2 rounded-sm hover_animation" value={NewMemberData.name} onChange={(e)=>SetNewMemberData({...NewMemberData,name:e.target.value})}/>
                                <input  required placeholder="Enter role" type="text" className="glass_effect p-2 rounded-sm hover_animation" value={NewMemberData.role} onChange={(e)=>SetNewMemberData({...NewMemberData,role:e.target.value})}/>
                                <input  required placeholder="Enter Gmail Id" type="email" className="glass_effect p-2 rounded-sm hover_animation" value={NewMemberData.email} onChange={(e)=>SetNewMemberData({...NewMemberData,email:e.target.value})}/>
                                <button type="submit" required className="bg-text-accent rounded-sm px-5 h-10 hover_animation cursor-pointer">Add New Member</button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
            <Side_bar/>
            <Footer/>
        </div>
    );
}

export default Team;