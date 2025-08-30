//importing components from materialUI, styled component is used to overwrite css of materialui
import {AppBar, Toolbar, styled, Box} from '@mui/material';

import { useContext } from 'react';
import { AccountContext } from '../context/AccountProvider';

//importing the login component
import LoginDialog from "./Accounts/LoginDialog";

//importing chat component
import ChatDialog from './Chat/ChatDialog';

const Box1 = styled(Box)`
    height: 100vh;
    background-color: #F0F2F5;
    box-shadow: none;
`
//storing appbar component inside another component to overwrite css

const ChatHeader = styled(AppBar)`
    height: 0;
    box-shadow: none;
`

const LoginHeader = styled(AppBar)`
    height: 220px;
    background-color: #00A884;
    box-shadow: none;
`

//defining a component

const Messenger = () => {

    const {account} = useContext(AccountContext);

    return(
        //using fragments to export multiple components as jsx doesnt allow that by default
        //also we replace the AppBar component to Header component as we have stored the appbar component inside the header component to give new styling
        //using box as a wrapper element in materialui
        <Box1>
            {
                account ? 
                <>
                    <ChatHeader>
                        <Toolbar></Toolbar>
                    </ChatHeader>
                    <ChatDialog/>
                </>
                :
                <>
                    <LoginHeader>
                        <Toolbar></Toolbar>
                    </LoginHeader>
                    <LoginDialog/>
                </>
            }
        </Box1>
    );
}

export default Messenger;

/* Extra Info-- So what we have done here is we have to check if there is any value inside the account variable and if there is then move to <ChatDialog> page and if not then stay on the <LoginDialog> page.*/