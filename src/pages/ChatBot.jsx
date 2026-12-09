import Side_bar from "../components/Side_bar";
import bot from "../assets/bot.png";
function ChatBot(){
    return(
        <>
        <Side_bar/>
        <div>
            <div className="ml-[20%] flex flex-col gap-5 p-5  min-h-screen">
                <div>
                    <h1>Ai Assistant</h1>
                    <div className="glass_effect flex items-center">
                        <img src={bot} alt="bot" className="w-50" />
                        <div>
                            <h2>"Hi! I'm your AI Assistant. I can help you manage projects, track tasks, and improve your productivity. What would you like to know</h2>
                        </div>
                    </div>
                    <div className="flex  justify-around mt-5">
                        <div className="bg-text-accent p-2 rounded-sm hover_animation cursor-pointer"> <h2>Show My Task</h2></div>
                        <div className="bg-text-accent p-2 rounded-sm hover_animation cursor-pointer"> <h2>Summarize Project</h2></div>
                        <div className="bg-text-accent p-2 rounded-sm hover_animation cursor-pointer"> <h2>New Idea</h2></div>
                    </div>
                </div>
                <div className="mt-auto flex justify-center pb-5">
                    <input className=" w-[90%] glass_effect p-2 rounded-sm  hover_animation " placeholder="Ask anything about your workspace..."/>
                </div>
            </div>
        </div>
        </>
    );
}

export default ChatBot;