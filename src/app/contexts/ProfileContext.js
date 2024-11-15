import { createContext, useContext, useState } from "react";
import dayjs from "dayjs"; // Make sure to import dayjs
import apiCall2 from "app/utils/apiCall2";
import { GETBANK, GETCOMMS, GETLOGO, GETRECEIPT } from "app/auth/Constants";
import { showToastError } from "app/components/Toast/ToastNotification";

export const ProfileDropDowns = createContext();

export const ProfileProvider = ({ children }) => {
    const [bank, setBank] = useState([]);
    const [loading, setLoading] = useState(false);
    const [Comms, setComms] = useState([]);
    const [filteredCommunications, setFilteredCommunications] = useState([])
    const [commsloading, setCommsLoading] = useState(false);
    const [receipts, setReceipts] = useState([]);
    const [logos, setLogos] = useState([]);
    const [CallHome, setCallHome] = useState([]);
    const [hosts, setHosts] = useState([]);
    const [hostKeys, setHostKeys] = useState([]);
    const [filteredBanks, setFilteredBanks] = useState([]);

    const [transactions, setTransactions] = useState([]);

    const fetchBanks = async (per_page = 50, searchQuery = "", dateRange = [dayjs(), dayjs()]) => {
        setLoading(true);
        const instance = apiCall2({ useFormData: false });

        try {
            const response = await instance.get(GETBANK, {
                    params: {
                        per_page,
                        searchQuery,
                        startDate: dateRange[0].format("YYYY-MM-DD"),
                        endDate: dateRange[1].format("YYYY-MM-DD"),
                    },
                })

            const sortedBanks = response.data.data.sort(
                (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
            );

            setBank(sortedBanks); // Use setBank to set the banks stat
           
              setFilteredBanks(sortedBanks);
        } catch (e) {
            const errorMessage = e?.response?.data?.message || "Failed to get banks";
            showToastError(errorMessage);
        } finally {
            setLoading(false);
        }
    };
    const fetchComms = async (per_page = 50, searchQuery = "", dateRange = [dayjs(), dayjs()]) => {
        setCommsLoading(true);
        const instance = apiCall2({ useFormData: false });

        try {
            const response = await instance.get(GETCOMMS, {
                    params: {
                        per_page,
                        searchQuery,
                        startDate: dateRange[0].format("YYYY-MM-DD"),
                        endDate: dateRange[1].format("YYYY-MM-DD"),
                    },
                })

            const sortedBanks = response.data.data.sort(
                (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
            );

            setComms(sortedBanks); // Use setBank to set the banks stat
           
            setFilteredCommunications(sortedBanks);
        } catch (e) {
            const errorMessage = e?.response?.data?.message || "Failed to get banks";
            showToastError(errorMessage);
        } finally {
            setLoading(false);
        }
    };


    return (
        <ProfileDropDowns.Provider value={{
            bank, setBank,
            Comms, setComms,
            receipts, setReceipts,
            logos, setLogos,
            CallHome, setCallHome,
            hosts, setHosts,
            hostKeys, setHostKeys,
            transactions, setTransactions,
            loading, fetchBanks,
            filteredBanks, setFilteredBanks, 
            commsloading, fetchComms,
            filteredCommunications, setFilteredCommunications
        }}>
            {children}
        </ProfileDropDowns.Provider>
    );
}

export const useProfile = () => useContext(ProfileDropDowns);
