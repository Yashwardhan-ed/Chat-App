import Chatbox from "../components/Chatbox"
import MyChats from "../components/MyChats"
import Navbar from "../components/Navbar"

function Chat() {   
  return (
    <div>
        <Navbar />
        <div className="flex flex-row max-h-screen">
            <MyChats />
            <Chatbox />
        </div>
    </div> 
  ) 
}

export default Chat     