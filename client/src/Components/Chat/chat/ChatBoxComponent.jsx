//this is the chatbox component which opens when you click on a contact to chat
import { useContext, useEffect, useState } from 'react';
import {Box} from '@mui/material';
import { AccountContext } from '../../../context/AccountProvider';
import { getConversation } from "../../../service/api";

//components
import ChatBoxHeader from './ChatBoxHeader';
import Messages from './Messages';

const ChatBoxComponent = () => {

    const { person, account} = useContext(AccountContext);

    const [conversation, setConversation] = useState({});

    useEffect( () => {
        const getConversationDetails = async () => {
            let data = await getConversation({senderId: account.sub, receiverId: person.sub});
            setConversation(data);
        }
        getConversationDetails();
    }, [person.sub]);

    return(
        <Box>
            <ChatBoxHeader person={person}/>
            <Messages person={person} conversation={conversation}/>
        </Box>
    )
}

export default ChatBoxComponent;