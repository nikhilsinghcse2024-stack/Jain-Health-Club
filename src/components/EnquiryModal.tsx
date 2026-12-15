import React from 'react';
import { EnquiryForm } from './EnquiryForm';
import { Modal } from './ui/Modal';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: string;
}

export function EnquiryModal({
  isOpen,
  onClose,
  defaultPlan,
}: EnquiryModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Book Your Free Trial"
      subtitle="Visit Jain Health Club in Kaveri Kunj, Kamla Nagar, Agra for a guided floor tour & workout."
    >
      <EnquiryForm source="modal" defaultPlan={defaultPlan} />
    </Modal>
  );
}
