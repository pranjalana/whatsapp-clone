import { Drawer, Box, Typography,styled } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

//components
import Profile from "./Profile";

const ProfileHeader = styled(Box)`
    background: #202c33;
    height: 107px;
    color: #d9dee0;
    display : flex;
    & > svg, & > p{
        margin-top: auto;
        padding: 15px;
        font-weight: 550;
    }
`

const ProfileView = styled(Box)`
    background: #111b21;
    height: 85%
`

const drawerStyle = {
    height:'100%',
    width:'40%',
    boxShadow:'none'
}

const InfoDrawer = ({open,setOpen}) => {

    const handleclose = () => {
        setOpen(false);
    }

    return (
        <Drawer
            open={open}
            onClose={handleclose}
            PaperProps={{sx:drawerStyle}}
            style={{ zIndex:1500}}
        >
            <ProfileHeader>
                <ArrowBack 
                    fontSize="medium"
                    onClick={() => setOpen(false)}
                    style={{cursor:'pointer'}} />
                <Typography fontSize={'18px'}>Profile</Typography>
            </ProfileHeader>
            <ProfileView>
                <Profile/>
            </ProfileView>
        </Drawer>
  );
};

export default InfoDrawer;