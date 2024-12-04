import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import Logo from "../../../../assets/zenith-bank.svg";
import { GETLOGOBYMERCHANTID, MERCHANTSACTIVATE } from "app/auth/Constants";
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

const View = ({ merchantData, getMerchants, onClose }) => {
  const [logo, setLogo] = useState("");
  const [bankName, setBankName] = useState("");
  const [loadingMerchantIds, setLoadingMerchantIds] = useState([]);
  const handlePrint = () => {
    window.print();
  };
  const handleAllFilter = async () => {
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(
        `${GETLOGOBYMERCHANTID}${merchantData?.terminal_id}`,
        {}
      );

      setLogo(response.data.data.download);
      setBankName(response.data.data.bankname);
    } catch (e) {
      console.error("API call error:", e); // Log the complete error

      const errorMessage =
        e?.response?.data?.message || "Failed to get transactions";
      showToastError(errorMessage);
    }
  };

  const ActivateMerchant = async (merchantId, action, email, username) => {
    const instance = apiCall({ useFormData: false });
    setLoadingMerchantIds((prev) => [...prev, merchantId]);

    try {
      const response = await instance.post(MERCHANTSACTIVATE, {
        id: merchantId,
        active: action,
        email,
        username,
      });

      if (response.status === 200 || response.status === 201) {
        if (action) {
          // This means you are activating the merchant
          showToastSuccess("Merchant Activated successfully");
        } else {
          // This means you are blocking the merchant
          showToastSuccess("Merchant blocked successfully");
        }

        onClose();
        // refresh the merchant list
        getMerchants();
      }
    } catch (e) {
      // const errorMessage =
      // e?.response?.data?.message || "Failed to change merchant status";
      showToastError(errorResolver(e));
    } finally {
      setLoadingMerchantIds((prev) => prev.filter((id) => id !== merchantId));
    }
  };

  useEffect(() => {
    if (merchantData?.terminal_id) {
      handleAllFilter();
    }
  }, [merchantData]);

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Merchant</h3>
      </StyledModalHeader>
      <StyledViewBody>
        <div>
          <h4>FULL NAME</h4>
          <span>{merchantData?.fullname}</span>
        </div>

        <div>
          <h4>USERNAME</h4>
          <span>{merchantData?.username}</span>
        </div>

        <div>
          <h4>EMAIL ADDRESS</h4>
          <span>{merchantData?.email}</span>
        </div>

        <div>
          <h4>PHONE NUMBER</h4>
          <span>{merchantData?.phonenumber}</span>
        </div>
        <div>
          <h4>DATE OF BIRTH</h4>
          <span>{seperateDateTime(merchantData?.dob)}</span>
        </div>

        <div>
          <h4>ADDRESS</h4>
          <span>{merchantData?.address}</span>
        </div>
        <div>
          <h4>LGA</h4>
          <span>{merchantData?.lga}</span>
        </div>
        <div>
          <h4>STATE</h4>
          <span>{merchantData?.state}</span>
        </div>
        <div>
          <h4>CITY</h4>
          <span>{merchantData?.city}</span>
        </div>
        <div>
          <h4>BUSINESS NAME</h4>
          <span>{merchantData?.businessname}</span>
        </div>

        <div>
          <h4>BUSINESS ADDRESS</h4>
          <span>{merchantData?.businessaddress}</span>
        </div>

        <div>
          <h4>ACCOUNT NUMBER</h4>
          <span>{merchantData?.bankaccountnumber}</span>
        </div>

        <div>
          <h4>BANK NAME</h4>
          <span>{merchantData?.bankname}</span>
        </div>

        <div>
          <h4>NIN</h4>
          <span>{merchantData?.nin}</span>
        </div>

        <div>
          <h4>BVN</h4>
          <span>{merchantData?.bvn}</span>
        </div>
        <div>
          <h4>CAC NUMBER</h4>
          <span>{merchantData?.cac}</span>
        </div>

        <div>
          <h4>MERCHANT ID NUMBER</h4>
          <span>{merchantData?.merchantid}</span>
        </div>
      </StyledViewBody>
      <StyledFooter>
        <IconButton
          onClick={() =>
            ActivateMerchant(
              merchantData.id,
              !merchantData.active, // Negate the current status for toggling
              merchantData.email,
              merchantData.username
            )
          }
          disabled={loadingMerchantIds.includes(merchantData.id)}
        >
          {loadingMerchantIds.includes(merchantData.id) ? (
            <CircularProgress size={24} />
          ) : merchantData.active ? (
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
