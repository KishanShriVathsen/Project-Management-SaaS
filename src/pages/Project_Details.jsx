import Side_bar from "../components/Side_bar"
import { File,Person,Database} from "lucide-react";
function Project_Details(){
    const progress=70;
    return(
        <>
        <Side_bar/>
        <div className="ml-[20%] flex flex-col gap-5 p-5">
            <div className="border-b-2">
                <div className="flex gap-5 items-center">
                    <File size={100}/>
                    <div>
                        <h1>Project Management SaaS</h1>
                        <p className="text-text-secondary">Build A Morden Website Which Should Be HelpFul For Real Time Solution</p>
                    </div> 
                </div>
                <div className="flex gap-5 my-5">
                    <div className="glass_effect p-2"><h4>OverView</h4></div>
                    <div className="glass_effect p-2"><h4>Tasks</h4></div>
                    <div className="glass_effect p-2"><h4>Files</h4></div>
                    <div className="glass_effect p-2"><h4>Activity</h4></div>
                </div>
            </div>
            <div className="grid grid-cols-[2fr_1fr] gap-5">
                <div className="glass_effect p-5 flex flex-col  justify-around gap-5">
                    <div>
                        <h2>About Project</h2>
                        <p className="text-text-secondary">A Complete SaaS Solution To Manage Project Track Tasks And Contrubite With Your Team</p>
                    </div>
                    <div>
                        <div>
                            <div>
                                <Database/>
                            </div>
                            <div>
                                <h3>Due Date</h3>
                                <p className="text-text-secondary">Dec 25,2026</p>
                            </div>
                        </div>

                        <div>
                            <div>
                                <Person/>
                            </div>
                            <div>
                                <h3>Team</h3>
                                <p className="text-text-secondary">5 Member</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="flex justify-end px-5">{progress}%</h3>
                        <div className="glass_effect w-full h-2 rounded-2xl overflow-hidden">
                                <div className="bg-text-accent h-full rounded-2xl transition-all duration-500" style={{width:`${progress}%`}}>
    
                                </div>
                        </div>
                    </div>
                </div>

                <div className="glass_effect p-5 flex flex-col gap-5">
                   
                    <h2>Project Member</h2>
                    <div className="flex items-center gap-5 justify-center">
                        <div className="flex gap-2">
                            <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h2>y</h2></div>
                            <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h2>e</h2></div>
                            <div className="w-15 h-15 bg-text-accent rounded-full flex justify-center items-center hover_animation"><h2>s</h2></div>
                        </div>
                    <h2 className="text-text-disabled">+2</h2>
                    </div>
                    <div className=" flex justify-center mt-5">
                        <button className="bg-text-accent p-2 rounded-sm w-50"><h3>Join Team</h3></button>
                    </div>
                    <div className=" flex flex-col gap-5">
                        <h3 className="text-text-secondary">Tag</h3>
                        <div className="grid grid-cols-3 h-10 gap-5">
                            <div className="bg-text-accent rounded-sm flex justify-center items-center"><p>React</p></div>
                            <div className="bg-text-accent rounded-sm flex justify-center items-center"><p>Tailwind Css</p> </div>
                            <div className="bg-text-accent rounded-sm flex justify-center items-center"><p>Next Js</p> </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}

export default Project_Details;