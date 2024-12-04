import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import Logo from "../../../../assets/zenith-bank.svg";
import {
  BANKUSERSVERIFY,
  GETLOGOBYBankUserID,
  BankUserSACTIVATE,
  BankUserSVERIFY,
  BANKUSERSACTIVATE,
} from "app/auth/Constants";
import CustomButton from "app/components/Button";
import { BorderBottom } from "@mui/icons-material";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";
import { useState, useEffect } from "react";
import { errorResolver, seperateDateTime } from "app/utils/utils";
import apiCall from "app/utils/apiCall";
import { verifyData } from "app/utils/constant";
const StyledViewBody = styled("div")(() => ({
  paddingBlock: "20px",
  width: " 100%",

  "& div": {
    display: "flex",
    paddingBlock: "2px",
    justifyContent: "space-between",
    alignItem: "center",
    borderBottom: "solid 1px #d9d9d9",
  },

  "& h4": {
    margin: "0px",
  },
}));
const StyledPrintArea = styled("div")({
  "@media print": {
    visibility: "visible",
  },
});

const StyledFooter = styled("div")({
  display: "flex",
  justifyContent: "end",
});

const View = ({ bankUserData, getbankUsers, onClose }) => {
  const [logo, setLogo] = useState("");
  const [bankName, setBankName] = useState("");
  const [loadingBankUserIds, setLoadingBankUserIds] = useState([]);
  const handlePrint = () => {
    window.print();
  };
  // const handleAllFilter = async () => {
  //   const instance = apiCall2({ useFormData: false });

  //   try {
  //     const response = await instance.get(
  //       `${GETLOGOBYBankUserID}${bankUserData?.terminal_id}`,
  //       {}
  //     );

  //     setLogo(response.data.data.download);
  //     setBankName(response.data.data.bankname);
  //   } catch (e) {
  //     console.error("API call error:", e); // Log the complete error

  //     const errorMessage =
  //       e?.response?.data?.message || "Failed to get BankUsers";
  //     showToastError(errorMessage);
  //   }
  // };

  const ActivateBankUser = async (bankUserId, action, email, username) => {
    const instance = apiCall({ useFormData: false });
    setLoadingBankUserIds((prev) => [...prev, bankUserId]);

    try {
      const response = await instance.post(BANKUSERSACTIVATE, {
        id: bankUserId,
        action,
        email,
        username,
      });

      if (response.status === 200 || response.status === 201) {
        if (action == verifyData.active) {
          // This means you are activating the BankUser
          showToastSuccess("BankUser Activated successfully");
        } else {
          // This means you are blocking the BankUser
          showToastSuccess("BankUser blocked successfully");
        }

        onClose();
        // refresh the BankUser list
        getbankUsers();
      }
    } catch (e) {
      // const errorMessage =
      // e?.response?.data?.message || "Failed to change BankUser status";
      showToastError(errorResolver(e));
    } finally {
      setLoadingBankUserIds((prev) => prev.filter((id) => id !== bankUserId));
    }
  };
  // useEffect(() => {
  //   if (bankUserData?.id) {
  //     handleAllFilter();
  //   }
  // }, [bankUserData]);

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View BankUser</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>FULL NAME</h4>
          <span>{bankUserData?.fullname}</span>
        </div>

        <div>
          <h4>USERNAME</h4>
          <span>{bankUserData?.username}</span>
        </div>

        <div>
          <h4>EMAIL ADDRESS</h4>
          <span>{bankUserData?.email}</span>
        </div>

        <div>
          <h4>PHONE NUMBER</h4>
          <span>{bankUserData?.phonenumber}</span>
        </div>
        <div>
          <h4>BANK NAME</h4>
          <span>{bankUserData?.bankname}</span>
        </div>
      </StyledViewBody>
      <StyledFooter>
        <IconButton
          onClick={() =>
            ActivateBankUser(
              bankUserData.id,
              bankUserData.status == verifyData.inactive
                ? verifyData.active
                : verifyData.inactive, // Negate the current status for toggling
              bankUserData.email,
              bankUserData.username
            )
          }
          disabled={loadingBankUserIds.includes(bankUserData.id)}
        >
          {loadingBankUserIds.includes(bankUserData.id) ? (
            <CircularProgress size={24} />
          ) : bankUserData.status == verifyData.inactive ? (
            <CustomButton color="primary" text="UnBlock" />
          ) : (
            <CustomButton color="error" text="Block" />
          )}
        </IconButton>
      </StyledFooter>
    </>
  );
};

export default View;
