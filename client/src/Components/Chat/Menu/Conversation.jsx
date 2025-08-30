import { useContext, useEffect, useState } from 'react';
import { Box, Typography, styled } from '@mui/material';

import { AccountContext } from '../../../context/AccountProvider';
import { setConversation, getConversation } from '../../../service/api';
import {FormatDate} from "../../../utils/common-utils";

const SingleChatBox = styled(Box)`
    display: flex;
    height: 45px;
    padding: 13px 0;
    cursor: pointer
`;

const ProfilePicture = styled('img')({
    height:50,
    width:50,
    borderRadius:'50%',
    padding: '0 14px',
});

const ChatNames = styled(Typography)`
    color: #aebac1;
`;

const Container = styled(Box)`
    display: flex;
`;

const Timestamp = styled(Typography)`
    font-size: 12px;
    margin-left: auto;
    color: #ffffff99;
    margin-right: 20px;
`;

const Text = styled(Typography)`
    display: block;
    color: #ffffff99;
    font-size: 14px;
`;

//destructuring user so it can be used as props
const Conversation = ({user}) => {

    const {setPerson, account, newMessageFlag} = useContext(AccountContext);
    const[message, setMessage] = useState({});

    useEffect(() => {
        const getConversationDetails = async () => {
            const data = await getConversation({senderId: account.sub, receiverId: user.sub});
            setMessage({text: data?.message, timestamp: data?.updatedAt })
        }
        getConversationDetails();
    })

    //here we are storing the information of the person whose chat we want to open using onclick and only that chat will open.
    const getUser = async() => {
        setPerson(user);
        await setConversation( {senderId: account.sub, receiverId: user.sub});
    }

    return(
        <SingleChatBox onClick={() => getUser()}>
            <Box>
                <ProfilePicture src={user.picture} alt='dp' />
            </Box>
            <Box style={{width:'100%'}}>
                <Container>
                    <ChatNames>{user.name}</ChatNames>
                    {
                        message?.text && 
                            <Timestamp>{FormatDate(message?.timestamp)}</Timestamp>
                    }
                </Container>
                <Box>
                    <Text>{message?.text?.includes('localhost') ? 'media' : message.text}</Text>
                </Box>
            </Box>
        </SingleChatBox>
    )
}

export default Conversation;