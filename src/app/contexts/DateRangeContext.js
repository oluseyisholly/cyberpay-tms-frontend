import { createContext, useContext, useState  } from "react";

const Global = createContext()

export const DateProvider = ({children})=>{
    const [dateRange, setDateRange] = useState('');

    return(
        <Global.Provider value={{
          dateRange, setDateRange
           
        }}>
            {children}
        </Global.Provider>
    )

}

export const UseDateRange = ()=> useContext(Global);