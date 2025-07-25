import React from "react";
import { StyledModalHeader } from "app/views/styles";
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
import { errorResolver, useCustomNavigate } from "app/utils/utils";
import apiCall from "app/utils/apiCall";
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

const StyledFooter = styled("div")({
  display: "flex",
  justifyContent: "end",
});

const View = ({ merchantData, onClose }) => {
  const navigate = useCustomNavigate();
  const [
    loadingInstantSettlementMerchantDetails,
    setLoadingInstantSettlementMerchantDetails,
  ] = useState(false);

  const [
    instantSettlementMerchantDetails,
    setInstantSettlementMerchantDetails,
  ] = useState(false);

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
    if (merchantData?.instant_settlement) {
      getInstantSettlementDetails(merchantData?.id);
    }
  }, [merchantData]);

  const handleMechantNavigate = () => {
    navigate(
      "/instant-settlement/merchants/wallet-history/" +
        instantSettlementMerchantDetails?.walletId
    );
  };

  return (
    <>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Merchant</h3>
      </StyledModalHeader>
      {loadingInstantSettlementMerchantDetails ? (
        <CustomCircularProgress size={50} />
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
          </StyledViewBody>
          <StyledFooter>
            <IconButton onClick={() => handleMechantNavigate()}>
              <CustomButton color="primary" text="view wallet history" />
            </IconButton>
          </StyledFooter>
        </>
      )}
    </>
  );
};

export default View;
