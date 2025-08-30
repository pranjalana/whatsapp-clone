//using axios library to create and use api functions
import axios from 'axios';

/*Axios library allows various api functions such as getmethod-to get data, postmethod-to send data and putmethod-in order to edit data*/
const url = 'http://localhost:8000';

export const addUser = async (data) => {
    try {
        //post method can take various arguments but minimum 2 is required
        /* api are asynchronous in nature that is why await function is used to tell the interpreter to wait for the data to reach. Await only works with async functions and hence we write async.*/
        await axios.post(`${url}/add`,data);
    } catch (error) {
        console.log('Error while using addUser API', error.message);
    }
}

export const getUsers = async () => {
    try {
        let response = await axios.get(`${url}/users`);
        return response.data;
    } catch (error) {
        console.log("Error while getting getUsers api",error.message);
    }
}

export const setConversation = async ( data ) => {
    try {
        axios.post(`${url}/conversation/add`, data);
    } catch (error) {
        console.log("Error while getting setConversation api",error.message);
    }
}

export const getConversation = async ( data ) => {
    try {
        let response = await axios.post(`${url}/conversation/get`, data);
        return response.data;
    } catch (error) {
        console.log("Error while getting getConversation api",error.message);
    }
}

export const newMessage = async (data) => {
    try {
        await axios.post(`${url}/message/add`, data);
    } catch (error) {
        console.log("Error while getting newMessage api", error.message);
    }
}

export const getMessages = async (id) => {
    try {
        let response = await axios.get(`${url}/message/get/${id}`);
        return response.data;
    } catch (error) {
        console.log("Error while getting getMessages api", error.message);
    }
}

export const uploadFile = async (data) => {
    try {
        return await axios.post(`${url}/file/upload`,data);
    } catch (error) {
        console.log("Error while getting uploadFile api", error.message);
    }
}