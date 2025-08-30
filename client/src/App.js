/*
//not needed currently
import logo from './logo.svg';
import './App.css';
*/

//Wrapping the complete function with GoogleOAuthProvider for logging purposes
import { GoogleOAuthProvider } from "@react-oauth/google";

/* In default export we can directly use the name of the component while importing.. For eg: import Messenger
However, in named export we have to use curly braces with the name of the component to be imported.. For eg: import {Messenger} */

//importing a component
import Messenger  from "./Components/Messenger";
import AccountProvider from "./context/AccountProvider";

//using the component in the main function
function App() {

  const clientId = '937575922681-6iilngn7ujimkmrl20uiqklepbvb3hcd.apps.googleusercontent.com'
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <AccountProvider>
        <Messenger/>
      </AccountProvider>
    </GoogleOAuthProvider>
  );
}

/* default export - only allows one component to be exported from the file
named export - allows multiple components to be exported from the file */
export default App;


//Extra Info-- to use context api we need to wrap the context component above the components we want to use it in and also we need to export the info by passing it as {{children}} in the context component.