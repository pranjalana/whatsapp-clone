//this code is for the connection of database to the server
import mongoose from "mongoose";
import dotenv from 'dotenv';

//initialising function
dotenv.config();

const USERNAME = process.env.DB_USERNAME;
const PASSWORD = process.env.DB_PASSWORD;

const Connection = async () => {

    /* Steps to obtain URL: 1) click on connect on the database tab in mongodb atlas
    2) click on mongodb driver
    3) select node js and version 2.2.12 or later
    4) copy the connection code and paste it here.*/
    const URL = `mongodb://${USERNAME}:${PASSWORD}@ac-yims4aa-shard-00-00.scvjrxz.mongodb.net:27017,ac-yims4aa-shard-00-01.scvjrxz.mongodb.net:27017,ac-yims4aa-shard-00-02.scvjrxz.mongodb.net:27017/?ssl=true&replicaSet=atlas-o1340e-shard-0&authSource=admin&retryWrites=true&w=majority&appName=clone-whatsapp`;

    try {
        //mongodb works on a server hence this becomes a asynchronous function 
        await mongoose.connect(URL, { useUnifiedTopology : true});
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Error while connecting with the database",error.message);
    }
}

export default Connection;

/* Extra Info--> nodemon installed so that the changes are reflected as soon as the code is saved and we do not have to restart the server over and over again.
dotenv is installed to keep the credentials safe as it is bad practice to directly hardcode the credentials in the file. */