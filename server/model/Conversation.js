import mongoose from 'mongoose';

//this schema will store the account of the person logged in, the account of the person we are texting to, last message to display in the chatbox area and timestamps.
const ConversationSchema = new mongoose.Schema({
    members: {
        type: Array
    },
    message: {
        type: String
    }},
    {
        timestamps: true
    }
)

const conversation = mongoose.model('Conversation', ConversationSchema);

export default conversation;