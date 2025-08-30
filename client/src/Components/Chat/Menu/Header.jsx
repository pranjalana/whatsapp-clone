import { useContext, useState } from "react";
import { AccountContext } from "../../../context/AccountProvider";

import {Box, styled} from '@mui/material';
//importing icons
import { AddCommentOutlined as MessageIcon, Podcasts as ChannelsIcon, ScheduleOutlined as StatusIcon, Diversity1Outlined as CommunityIcon } from '@mui/icons-material'

//components
import HeaderMenu from "./HeaderMenu";
import InfoDrawer from "../../Drawer/InfoDrawer";

const ChatContactsHeader = styled(Box)`
    height: 44px;
    background:#202C33;
    padding: 8px 16px ;
    display: flex;
    align-items: center;
`
//margin-left: auto shifts the elements to the right
const Icons = styled(Box)`
    margin-left: auto;
    & > * {
        margin-left: 2px;
        padding: 8px;
        color: #AEBAC1;
        margin-right:5px;
        margin-top:2px;
        cursor: pointer;
    };
    & :nth-child(4){
        font-size:22px;
    }
`
const Image = styled('img')({
    height:40,
    width:40,
    borderRadius:'50%'
})


const Header = () => {

    const [openDrawer, setOpenDrawer] = useState(false);

    const {account} = useContext(AccountContext);

    const toggleDrawer = () => {
        setOpenDrawer(true);
    }

    return(
        <>
            <ChatContactsHeader>
                <Image src={account.picture} alt="dp" 
                    onClick={() => toggleDrawer()}
                    style={{cursor:'pointer'}}/>
                <Icons>
                    <CommunityIcon/>
                    <StatusIcon/>
                    <ChannelsIcon/>
                    <MessageIcon/>
                    <HeaderMenu/>
                </Icons>
                <InfoDrawer open={openDrawer} setOpen={setOpenDrawer}/>
            </ChatContactsHeader>
        </>
    )
}

export default Header;