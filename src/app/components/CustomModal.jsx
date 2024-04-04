import React, { useState } from 'react';
import { Modal } from 'antd';

 const CustomModal = ({ children,  showModal, onCancel, isModalOpen, className, ...props }) => {
 

  return (
    <>
      <Modal  {...props} style={{ width: '100%', paddingInline: '7px'}}  footer={null} title={null} onCancel={onCancel} open={isModalOpen}>
            {
                children
            }
      </Modal>
    </>
  );
};

export default CustomModal;