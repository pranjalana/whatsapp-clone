import {Box, Typography, styled} from '@mui/material';
import { useContext } from 'react';
import { AccountContext } from '../../context/AccountProvider';

const ImageContainer = styled(Box)`
    display:flex;
    justify-content:center;
`;
const Display = styled('img')({
    width:200,
    height:200,
    borderRadius:'50%',
    padding:'25px 0',
});

const NameContainer = styled(Box)`
    padding: 12px 30px 2px;
    & :first-child{
        color:#046958;
        font-size:13px;
        font-weight:200;
    }
    & :last-child{
        margin: 14px 0;
        color: #ccd2d6;
    }
`;

const Description = styled(Box)`
    padding: 15px 20px 28px 30px;
    & > p {
        font-size:14px;
        color:#8696a0;
    }
`

const Profile = () => {

    const {account} = useContext(AccountContext);

    return(
        <>
            <ImageContainer>
                <Display src={account.picture} alt='dp'
                    style={{cursor:'pointer'}} />
            </ImageContainer>
            <NameContainer>
                <Typography>Your Name</Typography>
                <Typography>{account.name}</Typography>
            </NameContainer>
            <Description>
                <Typography>This is not your username or pin.This name will be visible to your WhatsApp contacts.</Typography>
            </Description>
            <NameContainer>
                <Typography>About</Typography>
                <Typography>Busy.</Typography>
            </NameContainer>
        </>
    )
}

export default Profile;