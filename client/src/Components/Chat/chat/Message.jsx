import { useContext } from "react";
import {Box, Typography, styled} from "@mui/material";
import { GetApp } from "@mui/icons-material";
import { FormatDate, downloadMedia } from "../../../utils/common-utils";
import { AccountContext } from "../../../context/AccountProvider"; 
import {iconPDF} from '../../../constants/data';

const SentMessageBox = styled(Box)`
    background: #005c4b;
    max-width: 60%;
    margin: 5px;
    margin-left: auto;
    padding: 5px;
    width: fit-content;
    display: flex;
    border-radius: 10px;
    word-break: break-word;
    color: #ffffff;
`;

const ReceivedMessageBox = styled(Box)`
    background: #202c33;
    max-width: 60%;
    margin: 5px;
    margin-right: auto;
    padding: 5px;
    width: fit-content;
    display: flex;
    border-radius: 10px;
    word-break: break-word;
    color: #ffffff;
`;

const TextMessage = styled(Typography)`
    font-size: 14px;
    padding: 0 25px 0 5px;
`;

const Time = styled(Typography)`
    font-size: 10px;
    color: #80aea5;
    margin-top: 6px;
    word-break: keep-all;
    margin-top: auto;
`;

const Message = ({message}) => {

    const { account } = useContext(AccountContext);

    return(
        <>
            {
                account.sub === message.senderId ?
                    <SentMessageBox>
                        {
                            message.type === 'file' ? <MessageImage message={message}/>: <MessageText message={message}/>
                        }
                    </SentMessageBox>
                :
                    <ReceivedMessageBox>
                        {
                            message.type === 'file' ? <MessageImage message={message}/>: <MessageText message={message}/>
                        }
                    </ReceivedMessageBox>


            }
        </>
    )
}

const MessageImage = ({message}) => {
    return(
        <Box style={{position:'relative'}}>
            {
                message?.text?.includes('.pdf') ?
                    <Box style={{display:'flex'}}>
                        <img src={iconPDF} alt="pdf" style={{width:80}} />
                        <Typography style={{fontSize:14}}>{message.text.split('/').pop()}</Typography>
                    </Box>
                :
                <img style={{width:300, height:'100%', objectFit:'cover'}} src={message.text} alt={message.text} />
            }
            <Time style={{position:'absolute', bottom:0, right:0}}>
                <GetApp
                    onClick={(e) => downloadMedia(e, message.text)}
                    style={{marginRight:10, border:'1px solid grey', borderRadius:'50%'}}
                    fontSize="small"
                />
                {FormatDate(message.createdAt)}
            </Time>
        </Box>
    )
}

const MessageText = ({message}) => {
    return(
        <>
            <TextMessage>{message.text}</TextMessage>
            <Time>{FormatDate(message.createdAt)}</Time>
        </>
    )
}
export default Message;