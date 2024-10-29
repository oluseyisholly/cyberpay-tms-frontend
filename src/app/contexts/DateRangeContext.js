import { createContext, useContext, useState  } from "react";
import dayjs from "dayjs";
const Global = createContext()

export const DateProvider = ({children})=>{
    const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);

    return(
        <Global.Provider value={{
          dateRange, setDateRange
           
        }}>
            {children}
        </Global.Provider>
    )

}

export const UseDateRange = ()=> useContext(Global);