import express from 'express';

import { addUser, getUsers } from '../controller/user_controller.js';
import { newConversation, getConversation } from '../controller/conversation_controller.js';
import { newMessage, getMessages } from '../controller/message-controller.js';
import { uploadFile, getImage } from '../controller/image-controller.js';
import upload from '../utils/upload.js';

const route = express.Router();

route.post('/add', addUser);
route.get('/users', getUsers);
route.post('/conversation/add', newConversation);
route.post('/conversation/get', getConversation);
route.post('/message/add', newMessage);
route.get('/message/get/:id', getMessages);

//upload.single() is a middleware which is used to perform some task before calling the main function when an api is hit
route.post('/file/upload', upload.single('file'), uploadFile);
route.get('/file/:filename', getImage);

export default route;