//creating search bar for searching contacts
import {Box, InputBase, styled} from '@mui/material';
import {Search as SearchIcon} from '@mui/icons-material';

const ParentBox1 = styled(Box)`
    background: #111b21;
    height: 45px;
    display: flex;
    align-items: center;
`;

const ParentBox2 = styled(Box)`
    background-color: #202c33;
    position: relative;
    margin: 0 13px;
    width: 100%;
    border-radius: 5px;
`;

const IconArea = styled(Box)`
    position:absolute;
    height:100%;
    padding: 6px 10px;
    color: #AEBAC1;
`;

const InputField = styled(InputBase)`
    width:100%;
    padding:16px;
    padding-left: 65px;
    height:15px;
    font-size:14px;
    color: #8696a0;
`;

const Search = ( {setText} ) => {

    return(
        <ParentBox1>
            <ParentBox2>
                <IconArea>
                    <SearchIcon
                        fontSize='small'
                        style={{cursor:'pointer'}}
                    />
                </IconArea>
                <InputField
                    placeholder='Search or Start a new chat'
                    //this is used to show matching contacts when searched for in search bar
                    onChange={(e) => setText(e.target.value)}/>
            </ParentBox2>
        </ParentBox1>
    )
}

export default Search;