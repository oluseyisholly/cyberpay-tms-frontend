import { createContext, useState  } from "react";

const LoginUserContext = createContext()

export const UserLoginProvider = ({children})=>{
    const [username, setUsername] = useState('');
    return(
        <LoginUserContext.Provider value={{
            username, setUsername,
        }}>
            {children}
        </LoginUserContext.Provider>
    )

}

export default LoginUserContext;