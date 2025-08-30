import conversation from "../model/Conversation.js";


export const newConversation = async (request,response) => {
    try {
        const senderId = request.body.senderId;
        const receiverId = request.body.receiverId;

        //checks if the reciever id and the sender id matches i.e the account whom we are sending message and the account from which we have logged in, exists already then shows that data and if it does not exist then creates the data
        const exist = await conversation.findOne({ members: { $all: [receiverId, senderId]}});

        if(exist) {
            return response.status(200).json('Conversation already exists!');
        };

        const newConversation = new conversation({
            members:[ senderId, receiverId]
        });

        await newConversation.save();
        return response.status(200).json('Conversation saved successfully');

    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const getConversation = async (request, response) => {
    try {
        const senderId = request.body.senderId;
        const receiverId = request.body.receiverId;
        
        let Conversation = await conversation.findOne({members: { $all: [receiverId, senderId]}});
        return response.status(200).json(Conversation);
    } catch (error) {
        return response.status(500).json(error.message);
    }
}