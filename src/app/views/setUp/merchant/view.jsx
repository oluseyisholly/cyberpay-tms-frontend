import React from "react";
import { StyledModalHeader, StyledViewBody } from "app/views/styles";
import { CircularProgress, IconButton, styled } from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import {
  GETINSTANTSETTLEMENTMERCHANT,
  MERCHANTSACTIVATE,
} from "app/auth/Constants";
import CustomButton from "app/components/Button";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { useState, useEffect } from "react";
import {
  errorResolver,
  formartFromkoboToNaira,
  seperateDateTime,
} from "app/utils/utils";
import apiCall from "app/utils/apiCall";
import CustomCircularProgress from "app/components/CircularProgress";

const StyledFooter = styled("div")({
  display: "flex",
  justifyContent: "end",
});

const View = ({ merchantData, getMerchants, onClose }) => {
  const [loadingMerchantIds, setLoadingMerchantIds] = useState([]);
  const [
    loadingInstantSettlementMerchantDetails,
    setLoadingInstantSettlementMerchantDetails,
  ] = useState(false);

  const [
    instantSettlementMerchantDetails,
    setInstantSettlementMerchantDetails,
  ] = useState(false);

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
    // if (merchantData?.terminal_id) {
    //   handleAllFilter();
    // }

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
        <CustomCircularProgress size={50} paddingBlock={"20px"} />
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
              <h4>BUSINESS NAME</h4>
              <span>{merchantData?.businessname || "N/A"}</span>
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
                    {formartFromkoboToNaira(
                      instantSettlementMerchantDetails?.balance
                    ) ?? "N/A"}
                  </span>
                </div>
              </>
            )}
            <div>
              <h4>BUSINESS ADDRESS</h4>
              <span>{merchantData?.businessaddress || "N/A"}</span>
            </div>

            <div>
              <h4>PHONE NUMBER</h4>
              <span>{merchantData?.phonenumber || "N/A"}</span>
            </div>
            <div>
              <h4>DATE OF BIRTH</h4>
              <span>{seperateDateTime(merchantData?.dob || "N/A")}</span>
            </div>

            <div>
              <h4>ADDRESS</h4>
              <span>{merchantData?.address || "N/A"}</span>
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
                <CustomButton color="error" text="Block" />
              ) : (
                <CustomButton color="primary" text="UnBlock" />
              )}
            </IconButton>
          </StyledFooter>
        </>
      )}
    </>
  );
};

export default View;
