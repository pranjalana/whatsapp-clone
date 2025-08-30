import { useEffect } from "react";
import {Box, InputBase, styled} from "@mui/material";
import { EmojiEmotionsOutlined, AttachFile, Mic } from "@mui/icons-material";

import { uploadFile } from "../../../service/api";

const FooterContainer = styled(Box)`
    height: 55px;
    background : #202c33;
    display: flex;
    width: 100%;
    align-items: center;
    padding: 0 15px;
    cursor: pointer;
    & > * {
        margin: 5px;
        color: #8696a0;
    }
`;

const MessageBox = styled(Box)`
    background-color: #2a3942;
    border-radius: 8px;
    width: calc(94% - 100px);
`;

const InputField = styled(InputBase)`
    width: 100%;
    padding: 20px;
    height: 20px;
    padding-left: 25px;
    font-size: 14px;
    color: #8696a0;
`;

const ClipIcon = styled(AttachFile)`
    transform: rotate(40deg);
`;


const ChatFooter = ({sendText, setValue, value, file, setFile, setImage}) => {

    useEffect(() => {
        const getImage = async () => {
            if(file){
                //converting the file data into chunks as cannot transfer the file as it is through api
                const data = new FormData();
                data.append('name',file.name);
                data.append('file',file);

                let response = await uploadFile(data);
                setImage(response.data);
            }
        }
        getImage();
    }, [file]);

    const onFileChange = (e) => {
        setFile(e.target.files[0]);
        setValue(e.target.files[0].name);
    }

    return(
        <FooterContainer>
            <EmojiEmotionsOutlined/>
            <label htmlFor="fileInput">
                <ClipIcon/>
            </label>
            <input 
                type="file"
                id="fileInput"
                style={{display:'none'}}
                onChange={(e) => onFileChange(e)}
            />
            <MessageBox>
                <InputField  
                    placeholder="Type a message"
                    onChange={(e) => setValue(e.target.value)}
                    onKeyPress={(e) => sendText(e)}
                    value={value}/>
            </MessageBox>
            <Mic/>
        </FooterContainer>
    )
}

export default ChatFooter;