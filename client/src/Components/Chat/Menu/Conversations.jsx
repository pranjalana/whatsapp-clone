//we have to call the api as soon as the component is mounted therefore using UseEffect hook
import { useEffect, useState, useContext } from "react";
import { getUsers } from "../../../service/api";
import { Box, styled, Divider } from '@mui/material';

//components
import Conversation from "./Conversation";
import {AccountContext} from "../../../context/AccountProvider";

//adding overflow: overlay helps if the number of users increases and a scrollbar appears to scroll down or up
const ChatBar = styled(Box)`
    height: 81vh;
    overflow: overlay;
`;

const StyleDivider = styled(Divider)`
    margin: 0 0 0 70px;
    background-color: #aebac1;
    opacity: 0.1
`;

const Conversations = ( {text} ) => {

    const [users, setUsers] = useState([]);

    //to stop displaying the user from which we have logged into the website
    const {account, socket, setActiveUsers} = useContext(AccountContext);

    useEffect(() => {
        const fetchData = async () => {
            let response = await getUsers();
            const filteredData = response.filter(user => user.name.toLowerCase().includes(text.toLowerCase()));
            setUsers(filteredData);
        }
        fetchData();
    }, [text]);

    //sending offline/online status through socket.io
    useEffect(() => {
        socket.current.emit('addUsers',account);
        socket.current.on("getUsers", users => {
            setActiveUsers(users);
        } )
    }, [account]);

    return(
        <ChatBar>
            { //this is to display the array of users stored in the database
                users.map(user => (
                    //checking if the account we have logged in from is not the same as the users stored
                    user.sub !== account.sub &&
                    <>
                        <Conversation user={user} />
                        <StyleDivider/>
                    </>
                ))
            }
        </ChatBar>
    )
}

export default Conversations;