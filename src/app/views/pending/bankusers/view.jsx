import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import Logo from "../../../../assets/zenith-bank.svg";
import {
  BANKUSERSVERIFY,
  GETLOGOBYMERCHANTID,
  MERCHANTSACTIVATE,
  MERCHANTSVERIFY,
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
  const [loadingMerchantIds, setLoadingMerchantIds] = useState([]);
  const handlePrint = () => {
    window.print();
  };
  // const handleAllFilter = async () => {
  //   const instance = apiCall2({ useFormData: false });

  //   try {
  //     const response = await instance.get(
  //       `${GETLOGOBYMERCHANTID}${bankUserData?.terminal_id}`,
  //       {}
  //     );

  //     setLogo(response.data.data.download);
  //     setBankName(response.data.data.bankname);
  //   } catch (e) {
  //     console.error("API call error:", e); // Log the complete error

  //     const errorMessage =
  //       e?.response?.data?.message || "Failed to get Merchants";
  //     showToastError(errorMessage);
  //   }
  // };

  const VerifyBankUser = async (id, action, email, username) => {
    const instance = apiCall({ useFormData: false });

    try {
      const response = await instance.post(BANKUSERSVERIFY, {
        id: id,
        action: action,
        email: email,
        username: username,
      });

      if (response.status === 200 || 201) {
        showToastSuccess(
          `Bank User ${
            verifyData?.true == action ? "verified" : "rejected"
          } successfully`
        );
        // Reload the merchant list to update the status
        getbankUsers();
      }
    } catch (e) {
      showToastError(errorResolver(e))
    }
    onClose();
  };

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Bank User</h3>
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
          onClick={() => {
            // Toggle between 'approved' or 'rejected' based on current status
            const newAction = verifyData.true;
            VerifyBankUser(
              bankUserData.id,
              newAction,
              bankUserData.email,
              bankUserData.username
            );
          }}
        >
          <CustomButton color="primary" text="Verify" />
        </IconButton>
        <IconButton
          onClick={() => {
            // Toggle between 'approved' or 'rejected' based on current status
            const newAction = verifyData.false;
            VerifyBankUser(
              bankUserData.id,
              newAction,
              bankUserData.email,
              bankUserData.username
            );
          }}
        >
          <CustomButton color="error" text="Reject" />
        </IconButton>
      </StyledFooter>
    </>
  );
};

export default View;
