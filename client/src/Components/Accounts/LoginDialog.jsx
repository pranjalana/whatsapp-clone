//importing components from materialUI
import { Dialog, Box, Typography, List, ListItem, styled } from "@mui/material";

//importing useContext hook
import { useContext } from "react";

//importing qrcode 
import { qrCodeImage } from "../../constants/data";

//importing google login using react-oauth/google library
import { GoogleLogin } from '@react-oauth/google';

//importing jwt-decode to decode the login credentials
//used {jwtDecode} instead of jwt-decode as it was not working
import {jwtDecode} from 'jwt-decode';

//importing AccountContext Component
import { AccountContext } from "../../context/AccountProvider";

//importing api function
import { addUser } from "../../service/api";

//styling box components
const MainBox = styled(Box)`
    display: flex;
`;
const LeftBox = styled(Box)`
    padding: 56px 0 56px 56px;
    height: 264;
    width: 264;
`;

//as img is not a component of the materialUI we handle the styling of it as an object
const QRCode = styled('img')({
    height: 264,
    width: 264,
    margin: '65px 0 0 140px'
});

const Title = styled(Typography)`
    font-size:26px;
    color: #525252;
    font-weight: 300;
    font-family: inherit;
    margin-bottom: 25px;
`;

const StyledList = styled(List)`
    &> li{
        padding : 0;
        margin-top: 15px;
        font-size: 18px;
        line-height: 28px;
        font-color: #4a4a4a;
    }
`
//using objects to handle css of the dialogbox
const dialogStyle = {
    height: '95%',
    marginTop: '12%',
    width: '80%',
    maxWidth: '100%',
    maxHeight: '100%',
    boxShadow: 'none',
    backgroundColor: '#ffffff',
    overflow: 'hidden'
}

//This is the first page and the login page for the web app
const LoginDialog = () => {

    const {setAccount} = useContext(AccountContext);

    const onLoginSuccess = async (res) => {
        const decoded = jwtDecode(res.credential);
        setAccount(decoded);
        addUser(decoded);
    };

    const onLoginError = (res) => {
        console.log('Login Failed.',res);
    };


    return(
        //open={true} means that dialog box will always appear on the page by default
        //paperprops is a component of materialUI used to handle the css of the component
        //using box components to mark different divs on the dialogbox and using typography element instead of p tag
        //Backdrop is a property of css which blurs the background color
        <Dialog 
            open={true}
            PaperProps={{sx: dialogStyle}}
            hideBackdrop={true}
        > 
            <MainBox>
                <LeftBox>
                    <Title>Use WhatsApp on your computer</Title>
                    <StyledList>
                        <ListItem>1. Open Whatsapp on your phone</ListItem>
                        <ListItem>2. Open Menu on Android, or Settings on iPhone</ListItem>
                        <ListItem>3. Tap Linked devices and then Link a device</ListItem>
                        <ListItem>4. Point your phone at this screen to capture the QR code</ListItem>
                    </StyledList>
                </LeftBox>
                <Box style = {{position: 'relative'}}>
                    <QRCode src={qrCodeImage} alt="qrcode"/>
                    <Box style = {{ position: 'absolute', top: '50%', transform : 'translateX(69%)'}}>
                        <GoogleLogin
                            onSuccess={onLoginSuccess}
                            onError={onLoginError}    
                        />
                    </Box>
                </Box>
            </MainBox>
        </Dialog>
    )
}

export default LoginDialog;

/*Extra Info-- we have imported useContext to use the context component we made.we then imported the AccountContext component to use the setAccount function. this function will store the decoded information to check if the login was successful or not */