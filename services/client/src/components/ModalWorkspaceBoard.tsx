import { Modal } from "@mantine/core";
import { memo } from "react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalWorkspaceBoard = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Создание доски в рабочем пространстве"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    ></Modal>
  );
});

export default ModalWorkspaceBoard;
