/*Using the context api in react. 
What is context? -> Usually, you will pass information from a parent component to a child component via props. But passing props can become verbose and inconvenient if you have to pass them through many components in the middle, or if many components in your app need the same information. Context lets the parent component make some information available to any component in the tree below it—no matter how deep—without passing it explicitly through props.*/

import { createContext, useState, useRef, useEffect } from "react";

import { io } from 'socket.io-client';

export const AccountContext = createContext(null);

//we can use this to check if the login was successfull or not using the context api by creating a component and using the state hook

const AccountProvider = ({children}) => {

    const [account, setAccount] = useState();
    const [person, setPerson] = useState({});
    const[activeUsers, setActiveUsers] = useState([]);    
    const[newMessageFlag, setNewMessageFlag] = useState(false);

    const socket = useRef();

    useEffect(() => {
        socket.current = io("ws://localhost:9000");
    }, []);

    return(
        <AccountContext.Provider value={{
            account,
            setAccount,
            person,
            setPerson,
            socket,
            activeUsers,
            setActiveUsers,
            newMessageFlag,
            setNewMessageFlag,
        }}>
            {children}
        </AccountContext.Provider>
    )
}

export default AccountProvider;