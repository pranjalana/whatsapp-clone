import { useContext } from "react";
import { Dialog, Box, styled } from "@mui/material";
import { AccountContext } from "../../context/AccountProvider";

//components
import Menu from "./Menu/Menu";
import EmptyChat from "./chat/EmptyChat";
import ChatBoxComponent from "./chat/ChatBoxComponent";

const ParentBox = styled(Box)`
    display:flex
`
const ChatContacts = styled(Box)`
    min-width: 520px;
`
const ChatBox = styled(Box)`
    width:73%;
    min-width:300px;
    border-left: 1px solid rgba(0,0,0,0.14);
`

const dialogStyle = {
    height: '100%',
    width: '100%',
    margin: 0,
    borderRadius:'0',
    maxWidth:'100%',
    maxHeight:'100%',
    boxShadow: 'none',
    backgroundColor: '#111b21',
    overflow: 'hidden'
}

const ChatDialog = () => {

    const { person } = useContext(AccountContext);

    return(
        <Dialog
            open={true}
            PaperProps={{sx: dialogStyle}}
            hideBackdrop={true}
            maxWidth={'md'}
        >
            <ParentBox>
                <ChatContacts>
                    <Menu/>
                </ChatContacts>
                <ChatBox>
                    { Object.keys(person).length ? <ChatBoxComponent/>:<EmptyChat/>}
                </ChatBox>
            </ParentBox>

        </Dialog>
    )
}

export default ChatDialog;