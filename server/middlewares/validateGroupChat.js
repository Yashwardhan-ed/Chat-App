// middleware for group chat creation
function validateGroupChat(req, res, next) {
    const { users, name, description, groupChat, groupAdmin } = req.body;
    const newGroupChat = {}
    try {
        if(!groupChat){
            return res.status(400).json({message: "This option is for creating group chat"})
        }
        if(!users || !name || !groupAdmin){
            return res.status(400).json({message: "users, name and groupAdmin are required"});
        }
        if(users.length < 2){
            return res.status(400).json({message: "At least 2 users are required to create a group chat"});
        }
        newGroupChat.users = users;
        newGroupChat.name = name;
        if(description) newGroupChat.description = description;
        newGroupChat.groupChat = true;
        newGroupChat.groupAdmin = groupAdmin;
        req.newGroupChat = newGroupChat;
        next();
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export default validateGroupChat;