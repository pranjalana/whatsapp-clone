//new node allows express to be imported directly instead of using require keyword
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import Connection from './database/db.js';
import Route from './routes/route.js';
//need to call express as a function
const app = express();

app.use(cors());
app.use(bodyParser.json({extended : true}));
app.use(bodyParser.urlencoded({extended: true}));
//directing all the traffic from empty end point to the route
app.use('/',Route);

Connection();

//defining the port on which express will listen
const PORT = 8000;

//listen method takes 2 arguments..1st the port number and 2nd the function required to be called as the the method is running
app.listen(PORT,() =>  console.log(`Server is running successfully on ${PORT}`));

/*extra info--> cors is a cross origin resouce sharing error which is a browser specific error which does not allow to share files from one port to another and hence we installed the cors package to allow the sharing 
bodyParser is a package that tells the api to use the body of the request.*/