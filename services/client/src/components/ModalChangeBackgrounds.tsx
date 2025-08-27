import { Button, Flex, Modal, TextInput } from "@mantine/core";
import { memo } from "react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalChangeBackgrounds = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Сменить фон"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex justify="space-between" gap="7px" w="100%">
          <TextInput placeholder="Адрес электронной почты или имя" w="70%" />
          <Button variant="default" w="30%">
            Поделиться
          </Button>
        </Flex>
      </Flex>
    </Modal>
  );
});

export default ModalChangeBackgrounds;
