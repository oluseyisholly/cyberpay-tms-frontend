import { styled, MenuItem, Tab, Box } from "@mui/material";
import * as Yup from "yup";
import React from "react";
import { StyledModalHeader } from "app/views/styles";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import { TabContext, TabList, TabPanel } from "@mui/lab";
import ZenithForm from "./zenithForm";
import FcmbForm from "./fcmbForm";
import ChaseMfbForm from "./chaseMfbForm";
import SunTrustForm from "./suntrust";

const banks = {
  FCMB: "FCMB",
  ZENITH: "ZENITH",
  CHASE_MFB: "CHASE_MFB",
  SUN_TRUST: "SUN_TRUST",
};

const { FCMB, ZENITH, CHASE_MFB, SUN_TRUST } = banks;

const AddVirtualAccount = ({
  editable = false,
  VirtualData,
  onClose,
  handleGetAllVirtualAccount,
}) => {
  const [value, setValue] = React.useState(FCMB);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <StyledModalHeader>
        <AccountBalanceIcon />
        <h3>{editable ? "Edit Virtual Account" : "Add Virtual Account"}</h3>
      </StyledModalHeader>
      <TabContext
        value={editable ? VirtualData.bank_name.toUpperCase() : value}
      >
        <Box>
          <TabList sx={{overflow: 'auto'}} onChange={handleChange} aria-label="lab API tabs example">
            <Tab label="FCMB" disabled={editable} value={FCMB} />
            <Tab label="Zenith" disabled={editable} value={ZENITH} />
            <Tab label="Chase MFB" disabled={editable} value={CHASE_MFB} />
            <Tab label="Sun Trust" disabled={editable} value={SUN_TRUST} />
          </TabList>
        </Box>
        <TabPanel value={FCMB}>
          <FcmbForm
            editable={editable}
            VirtualData={VirtualData}
            onClose={onClose}
            handleGetAllVirtualAccount={handleGetAllVirtualAccount}
          />
        </TabPanel>
        <TabPanel value={ZENITH}>
          <ZenithForm
            editable={editable}
            VirtualData={VirtualData}
            onClose={onClose}
            handleGetAllVirtualAccount={handleGetAllVirtualAccount}
          />
        </TabPanel>
        <TabPanel value={CHASE_MFB}>
          <ChaseMfbForm
            editable={editable}
            VirtualData={VirtualData}
            onClose={onClose}
            handleGetAllVirtualAccount={handleGetAllVirtualAccount}
          />
        </TabPanel>

        <TabPanel value={SUN_TRUST}>
          <SunTrustForm
            editable={editable}
            VirtualData={VirtualData}
            onClose={onClose}
            handleGetAllVirtualAccount={handleGetAllVirtualAccount}
          />
        </TabPanel>
      </TabContext>
    </Box>
  );
};

export default AddVirtualAccount;
