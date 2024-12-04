import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  DialogActions,
} from "@mui/material";

const DialogModal = ({
  title,
  content,
  handleConfirmDelete,
  handleCancel,
  ...props
}) => {
  return (
    <Dialog {...props} aria-labelledby="confirm-delete-dialog">
      <DialogTitle id="confirm-delete-dialog">{title}</DialogTitle>
      <DialogContent>{content}</DialogContent>
      <DialogActions>
        <Button onClick={handleCancel} color="primary">
          Cancel
        </Button>
        <Button onClick={handleConfirmDelete} color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialogModal;
