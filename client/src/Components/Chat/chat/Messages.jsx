//this is the area where messages are displayed
import {Box, styled} from "@mui/material";
import { useContext, useState, useEffect, useRef } from "react";
import {AccountContext} from '../../../context/AccountProvider';
import { getMessages, newMessage } from "../../../service/api";


//components
import ChatFooter from "./ChatFooter";
import Message from "./Message";

const ChatBackground = styled(Box)`
    background: url(${'https://wallpapercave.com/wp/wp6988787.png'});
    background-size: 50%;
    opacity: 0.6;
`;

const ChatBackgroundComponent = styled(Box)`
    height: 80vh;
    overflow-y: scroll;
`;

const Messages = ({person, conversation}) => {

    const [value, setValue] = useState('');
    const[messages, setMessages] = useState([]);
    const[file, setFile] = useState();
    const[image, setImage] = useState('');
    const[incomingMessage, setIncomingMessage] = useState(null);

    const scrollRef = useRef();

    const {account, socket, newMessageFlag, setNewMessageFlag} = useContext(AccountContext);

    useEffect(() => {
        socket.current.on('getMessage', data => {
            setIncomingMessage({
                ...data,
                createdAt: Date.now(),
            })
        })
    }, []);

    useEffect(() => {
        const getMessageDetails = async () => {
            let data = await getMessages(conversation._id);
            setMessages(data);
        }
        conversation._id && getMessageDetails();
    }, [person._id, conversation._id, newMessageFlag]);

    //keeps the scrollbar at the bottom so the latest messages are viewed whenever the chat is opened
    useEffect(() => {
        scrollRef.current?.scrollIntoView({transition: 'smooth'})
    }, [messages])

    useEffect(() => {
        incomingMessage && conversation?.members?.includes(incomingMessage.senderId) && 
            setMessages(prev => [...prev, incomingMessage])
    }, [incomingMessage,conversation]);

    const sendText = async (e) => {
        const code = e.keyCode || e.which;
        if(code === 13){
            let message = {};
            if(!file){
                message = {
                    senderId : account.sub,
                    receiverId : person.sub,
                    conversationId: conversation._id,
                    type: 'text',
                    text: value
                }
            }
            else {
                message = {
                    senderId : account.sub,
                    receiverId : person.sub,
                    conversationId: conversation._id,
                    type: 'file',
                    text: image
                }
            }

            socket.current.emit("sendMessage", message);

            //this will call the api and send the message to the database
            await newMessage(message);

            //clearing the value of the last message
            setValue('');
            setFile('');
            setImage('');
            setNewMessageFlag(prev => !prev);
        }
    }

    return(
        <ChatBackground>
            <ChatBackgroundComponent>
                {
                    messages && messages.map(message => (
                        <Box ref={scrollRef}>
                            <Message message={message}/>
                        </Box>
                    ))
                }
            </ChatBackgroundComponent>
            <ChatFooter sendText={sendText}
                setValue={setValue}
                value={value}
                file={file}
                setFile={setFile}
                setImage={setImage}/> 
        </ChatBackground>
    )
}

export default Messages;