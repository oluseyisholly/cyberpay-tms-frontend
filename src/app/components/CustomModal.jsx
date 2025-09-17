import React, { useState } from "react";
import { Modal } from "antd";
import { styled } from "@mui/material";

const StyledModal = styled(Modal)((props) => ({
  width: `${props?.modalWidth ? props?.modalWidth : "520px"} !important`,
}));

const CustomModal = ({
  modalWidth,
  children,
  showModal,
  onCancel,
  isModalOpen,
  className,
  style,
  ...props
}) => {
  return (
    <>
      <StyledModal
        modalWidth={modalWidth}
        {...props}
        styles={{ width: "100% !important", paddingInline: "7px" }}
        footer={null}
        title={null}
        onCancel={onCancel}
        open={isModalOpen}
      >
        {children}
      </StyledModal>
    </>
  );
};

export default CustomModal;
