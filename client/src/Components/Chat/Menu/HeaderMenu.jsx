import { useState } from "react";

import { MoreVert } from "@mui/icons-material";
import {Menu, MenuItem, styled} from "@mui/material";

const MenuList = styled(MenuItem)`
    font-size:14px;
    background: #233138;
    padding: 15px 60px 5px 24px;
    color: #aebac1;
`

const HeaderMenu = () => {

    const [open, setOpen] = useState(null);

    const handleClose = () => {
        setOpen(null);
    }

    const handleClick = (e) => {
        setOpen(e.currentTarget);
    }
    
    return (

    <>
      <MoreVert onClick={handleClick}/>
      <Menu
        anchorEl={open}
        keepMounted
        open={open}
        onClose={handleClose}
        getContentAnchorE1={null}
        anchorOrigin={{
            vertical:'bottom',
            horizontal:'center'
        }}
        transformOrigin={{
            vertical:'top',
            horizontal:'right'
        }}
        //applies the background color even to the padding given to the menu items
        sx={{
            '& .MuiPaper-root': {
                bgcolor: '#233138',
            },
        }}
      >
        <MenuList onClick={handleClose}>New Group</MenuList>
        <MenuList onClick={handleClose}>New Community</MenuList>
        <MenuList onClick={handleClose}>Archived</MenuList>
        <MenuList onClick={handleClose}>Starred Messages</MenuList>
        <MenuList onClick={handleClose}>Select Chats</MenuList>
        <MenuList onClick={handleClose}>Settings</MenuList>
        <MenuList onClick={handleClose}>Log Out</MenuList>
      </Menu>
    </>
  );
};

export default HeaderMenu;

/* Extra Info-- keepmounted, getContentAnchor, transformOrigin and anchorOrigin properties are used to open the dialog box at the specific position required and if these are not used then the menu list gets open anywehere on the webpage. */