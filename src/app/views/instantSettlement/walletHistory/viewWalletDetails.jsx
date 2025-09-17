import { GETINSTANTSETTLEMENTMERCHANT } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { useState } from "react";
import ImageIcon from "@mui/icons-material/Image";
import {
  StyledModalHeader,
  StyledViewBody,
  StyledFooter,
} from "app/views/styles";
import CustomCircularProgress from "app/components/CircularProgress";
import { useEffect } from "react";
import { formartFromkoboToNaira } from "app/utils/utils";
import { IconButton } from "@mui/material";
import CustomButton from "app/components/Button";
import useAuth from "app/hooks/useAuth";

const ViewWalletDetails = ({
  openPayout,
  isModalOpen,
  setBalance,
  refreshValue,
}) => {
  const { user } = useAuth();

  const [
    loadingInstantSettlementMerchantDetails,
    setLoadingInstantSettlementMerchantDetails,
  ] = useState(false);

  const [
    instantSettlementMerchantDetails,
    setInstantSettlementMerchantDetails,
  ] = useState(false);

  const getInstantSettlementDetails = async () => {
    try {
      const instance = apiCall({ useFormData: false });
      setLoadingInstantSettlementMerchantDetails(true);
      const response = await instance.get(GETINSTANTSETTLEMENTMERCHANT);

      setInstantSettlementMerchantDetails(response?.data?.details);
      setBalance(response?.data?.details?.balance);
    } catch (e) {}

    setLoadingInstantSettlementMerchantDetails(false);
  };

  useEffect(() => {
    getInstantSettlementDetails();
  }, [refreshValue]);

  return (
    <div>
      <StyledModalHeader>
        <ImageIcon />
        <h3>View Wallet Details</h3>
      </StyledModalHeader>
      {loadingInstantSettlementMerchantDetails ? (
        <CustomCircularProgress size={50} paddingBlock={"20px"} />
      ) : (
        <>
          <StyledViewBody>
            <div>
              <h4>WALLET ID</h4>
              <span>{instantSettlementMerchantDetails?.walletId || "N/A"}</span>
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
              <h4>ACCOUNT NAME</h4>
              <span>
                {instantSettlementMerchantDetails?.accountName || "N/A"}
              </span>
            </div>
            <div>
              <h4>ACCOUNT NUMBER</h4>
              <span>
                {instantSettlementMerchantDetails?.accountNumber || "N/A"}
              </span>
            </div>
            <div className="balance">
              <h4>BALANCE</h4>
              <span>
                {formartFromkoboToNaira(
                  instantSettlementMerchantDetails?.balance
                ) ?? "N/A"}
              </span>
            </div>
          </StyledViewBody>

          <StyledFooter>
            <IconButton onClick={() => openPayout()}>
              <CustomButton color="primary" text="Pay Out" />
            </IconButton>
          </StyledFooter>
        </>
      )}
    </div>
  );
};

export default ViewWalletDetails;
