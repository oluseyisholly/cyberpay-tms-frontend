import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
} from "@mui/material";

export const TerminalUploadDialog = ({
  open,
  merchantId,
  title,
  handleCloseUploadDialog,
  uploadLoading,
  handleFileChange,
  handleUploadTerminal,
}) => {




  return (
    <Dialog open={open} onClose={handleCloseUploadDialog}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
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
