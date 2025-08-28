import React from "react";
import { StyledModalHeader } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import Logo from "../../../../assets/zenith-bank.svg";
import {
  GETINSTANTSETTLEMENTMERCHANT,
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
import CustomCircularProgress from "app/components/CircularProgress";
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
  const [
    loadingInstantSettlementMerchantDetails,
    setLoadingInstantSettlementMerchantDetails,
  ] = useState(false);
  const [
    instantSettlementMerchantDetails,
    setInstantSettlementMerchantDetails,
  ] = useState(false);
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
        e?.response?.data?.message || "Failed to get Merchants";
      showToastError(errorMessage);
    }
  };

  const VerifyMerchant = async (merchantId, action, email, username) => {
    const instance = apiCall({ useFormData: false });

    try {
      const response = await instance.post(MERCHANTSVERIFY, {
        id: merchantId,
        action: action,
        email: email,
        username: username,
      });

      if (response.status === 200 || 201) {
        showToastSuccess(
          `Merchant ${
            verifyData?.approved == action ? "verified" : "rejected"
          } successfully`
        );
        // Reload the merchant list to update the status
        getMerchants();
      }
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to activate merchant";
      if (e?.response?.status === 400 && e?.response?.data?.validationErrors) {
        const validationErrors = e.response.data.validationErrors;
        const formattedErrors = validationErrors.join(", ");
        const statuses = e?.response?.statusCode;
        showToastError(formattedErrors);
      } else {
        showToastError(errorMessage);
      }
      showToastError(errorMessage);
    }
    onClose();
  };

  const getInstantSettlementDetails = async (merchantId) => {
    try {
      const instance = apiCall({ useFormData: false });
      setLoadingInstantSettlementMerchantDetails(true);
      const response = await instance.get(
        GETINSTANTSETTLEMENTMERCHANT + merchantId
      );

      setInstantSettlementMerchantDetails(response?.data?.details);
    } catch (e) {}

    setLoadingInstantSettlementMerchantDetails(false);
  };

  useEffect(() => {
    if (merchantData?.terminal_id) {
      handleAllFilter();
    }

    if (merchantData?.instant_settlement) {
      getInstantSettlementDetails(merchantData?.id);
    }
  }, [merchantData]);

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Merchant</h3>
      </StyledModalHeader>
      {loadingInstantSettlementMerchantDetails ? (
        <CustomCircularProgress size={50} paddingBlock="20px" />
      ) : (
        <>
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
              <span>{merchantData?.phonenumber || "N/A"}</span>
            </div>
            <div>
              <h4>DATE OF BIRTH</h4>
              <span>{seperateDateTime(merchantData?.dob) || "N/A"}</span>
            </div>
            <div>
              <h4>MERCHANT ID NUMBER</h4>
              <span>{merchantData?.merchantid || "N/A"}</span>
            </div>
            {merchantData?.instant_settlement && (
              <>
                <div>
                  <h4>WALLET ID</h4>
                  <span>
                    {instantSettlementMerchantDetails?.walletId || "N/A"}
                  </span>
                </div>
                <div>
                  <h4>WALLET STATUS</h4>
                  <span>
                    {instantSettlementMerchantDetails?.walletStatus || "N/A"}
                  </span>
                </div>
                <div>
                  <h4>BUSINESS CODE</h4>
                  <span>
                    {instantSettlementMerchantDetails?.businessCode || "N/A"}
                  </span>
                </div>
                <div>
                  <h4>BALANCE</h4>
                  <span>
                    {instantSettlementMerchantDetails?.balance ?? "N/A"}
                  </span>
                </div>
              </>
            )}

            <div>
              <h4>ADDRESS</h4>
              <span>{merchantData?.address || "N/A"}</span>
            </div>
            <div>
              <h4>BUSINESS ADDRESS</h4>
              <span>{merchantData?.businessaddress || "N/A"}</span>
            </div>
            <div>
              <h4>LGA</h4>
              <span>{merchantData?.lga || "N/A"}</span>
            </div>
            <div>
              <h4>STATE</h4>
              <span>{merchantData?.state || "N/A"}</span>
            </div>
            <div>
              <h4>CITY</h4>
              <span>{merchantData?.city || "N/A"}</span>
            </div>
            <div>
              <h4>BUSINESS NAME</h4>
              <span>{merchantData?.businessname || "N/A"}</span>
            </div>

            <div>
              <h4>ACCOUNT NUMBER</h4>
              <span>{merchantData?.bankaccountnumber || "N/A"}</span>
            </div>

            <div>
              <h4>BANK NAME</h4>
              <span>{merchantData?.bankname || "N/A"}</span>
            </div>

            <div>
              <h4>NIN</h4>
              <span>{merchantData?.nin || "N/A"}</span>
            </div>

            <div>
              <h4>BVN</h4>
              <span>{merchantData?.bvn || "N/A"}</span>
            </div>
            <div>
              <h4>CAC NUMBER</h4>
              <span>{merchantData?.cac || "N/A"}</span>
            </div>
          </StyledViewBody>
          <StyledFooter>
            <IconButton
              onClick={() => {
                // Toggle between 'approved' or 'rejected' based on current status
                const newAction = verifyData.approved;
                VerifyMerchant(
                  merchantData.id,
                  newAction,
                  merchantData.email,
                  merchantData.username
                );
              }}
            >
              <CustomButton color="primary" text="Verify" />
            </IconButton>
            <IconButton
              onClick={() => {
                // Toggle between 'approved' or 'rejected' based on current status
                const newAction = verifyData.rejected;
                VerifyMerchant(
                  merchantData.id,
                  newAction,
                  merchantData.email,
                  merchantData.username
                );
              }}
            >
              <CustomButton color="error" text="Reject" />
            </IconButton>
          </StyledFooter>
        </>
      )}
    </>
  );
};

export default View;
