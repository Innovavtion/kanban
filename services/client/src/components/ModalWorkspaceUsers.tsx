import { Modal } from "@mantine/core";
import { memo } from "react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalWorkspaceUsers = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Пользователи рабочего пространства"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    ></Modal>
  );
});

export default ModalWorkspaceUsers;
