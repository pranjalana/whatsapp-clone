//this is the header part of ChatBox Component
import { useContext } from "react";
import {Box,Typography,styled} from "@mui/material";
import {Search, MoreVert} from "@mui/icons-material";
import { AccountContext } from "../../../context/AccountProvider";
//import { emptyProfilePicture } from "../../../constants/data";

const Header = styled(Box)`
    height: 44px;
    background:#202C33;
    padding: 8px 16px ;
    display: flex;
    align-items:center;
`;

const Image = styled('img')({
    height:40,
    width:40,
    objectFit:'cover',
    borderRadius:'50%',
});

// !important tells material-ui to use the css as it is important, material-ui tends to overlook the hardcoded css if not used the !important tag.
const Name = styled(Typography)`
    margin-left: 12px !important;
    color: #AEBAC1;
`;

const Status = styled(Typography)`
    margin-left: 12px !important;
    font-size: 12px;
    color: #aebac1;
    opacity: 0.6;
`;

const IconArea = styled(Box)`
    margin-left: auto;
    & > svg {
        padding: 8px;
        font-size: 24px;
        color: #AEBAC1;
        cursor: pointer;
    }
`;

const ChatBoxHeader = ({person}) => {

    const { activeUsers} = useContext(AccountContext);

    return(
        <Header>
            <Image src={person.picture} alt="dp" />
            <Box>
                <Name>{person.name}</Name>
                <Status>{activeUsers?.find(user => user.sub === person.sub) ? 'Online': 'Offline'}</Status>
            </Box>
            <IconArea>
                <Search/>
                <MoreVert/>
            </IconArea>
        </Header>
    )
}

export default ChatBoxHeader;