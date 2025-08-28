import styled from "@emotion/styled";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Icon,
} from "@mui/material";
import { downloadFile } from "app/utils/utils";
import { useState } from "react";

const TemplateWrapper = styled("div")(() => ({
  marginBottom: "10px",
  display: "flex",
  alignItems: "center",
  gap: "5px",
  cursor: "pointer",
}));

export const TerminalUploadDialog = ({
  open,
  merchantId,
  title,
  handleCloseUploadDialog,
  uploadLoading,
  handleFileChange,
  handleUploadTerminal,
}) => {
  const [isLoadingDownload, setIsLoadingDownload] = useState(false);

  const handleDownload = async () => {
    await downloadFile(
      `${process.env.REACT_APP_BASE_URL}/templates/IS_Merchant_upload_template.xlsx`,
      "Instant Settlement Merchant Upload Template.xlsx"
    );
  };

  return (
    <Dialog open={open} onClose={handleCloseUploadDialog}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <TemplateWrapper onClick={handleDownload}>
          <Icon fontSize="large">{"cloud_download"}</Icon>
          <span>Download Template</span>
        </TemplateWrapper>
        <input type="file" accept=".xls,.xlsx" onChange={handleFileChange} />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseUploadDialog} color="primary">
          Cancel
        </Button>
        <Button
          onClick={handleUploadTerminal}
          color="primary"
          disabled={uploadLoading}
        >
          {uploadLoading ? <CircularProgress size={24} /> : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
