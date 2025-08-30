import { request, response } from 'express';
import User from '../model/User.js';

//Info-->using the findOne function to check if any user exists using the 'sub' field. Adding the await and async as the database is deployed on cloud.
export const addUser = async (request, response) => {
    try {
        let exist = await User.findOne({sub : request.body.sub});

        if(exist){
            //here we are checking if the user already exists then we send the respond that 'user already exists
            response.status(200).json({msg : 'User already exists'});
            return;
        }

        //if the user does not exist then a new user is created and it is validated 
        const newUser = new User(request.body);
        //now to save the new user into the database
        await newUser.save();
        return response.status(200).json(newUser);

    } catch (error) {
        return response.status(500).json(error.message);
    }
}

//making a api function to get users and display it in the conversation list
export const getUsers = async (request,response) => {

    try {
        //using find function to find data and using the empty object to get all data from the request body and not a particular data
        const users = await User.find({});
        return response.status(200).json(users);
    } catch (error) {
        return response.status(500).json(error.message);
    }
}