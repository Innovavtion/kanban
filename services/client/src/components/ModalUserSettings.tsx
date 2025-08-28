import { Avatar, Flex, Group, Modal, Text, Textarea } from "@mantine/core";
import { IconAlignJustified, IconUser } from "@tabler/icons-react";
import { memo } from "react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalUserSettings = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Настройки пользователя"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    ></Modal>
  );
});

export default ModalUserSettings;
