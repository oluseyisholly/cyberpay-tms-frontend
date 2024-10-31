import { createContext, useContext, useState } from "react";

export const ProfileDropDowns= createContext()

export const ProfileProvider=({children})=>{
    const [bank, setBank] = useState([]);
    const [Communications, setCommunications] = useState([])
    const [receipts, setReceipts] = useState([])
    const [logos, setLogos] = useState([]);
    const [CallHome, setCallHome] = useState([]);
    const [hosts, setHosts]= useState([])
    const [hostKeys, setHostKeys] = useState([])
    const [transactions, setTransactions] = useState([]);





    return(
<ProfileDropDowns.Provider value={{
    bank, setBank,
    Communications, setCommunications,
    receipts, setReceipts,
    logos, setLogos,
    CallHome, setCallHome,
    hosts, setHosts,
    hostKeys, setHostKeys,
    transactions, setTransactions

}}>
    {children}
</ProfileDropDowns.Provider>
)
}

export const useProfile = () => useContext(ProfileDropDowns);
