import {Box, styled} from '@mui/material';

const EmptyArea = styled(Box)`
    width: 930px;
    height: 100vh;
    background-color : #222e35;
    border-left: 1px solid #9ca8af;
`

const EmptyChat = () => {

    return(
            <EmptyArea>
            </EmptyArea>
    )
}

export default EmptyChat;