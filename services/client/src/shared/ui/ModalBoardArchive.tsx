import { memo } from "react";

import { Button, Flex, Modal, Paper, Text, TextInput } from "@mantine/core";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalBoardArchive = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Архив"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex justify="space-between" gap="7px" w="100%">
          <TextInput placeholder="Поиск в архиве" w="70%" />
          <Button variant="default" w="30%">
            К спискам
          </Button>
        </Flex>
        <Paper p="xl" bg="var(--mantine-color-gray-light)" radius="md">
          <Text ta={"center"}>Нет архивных карточек</Text>
        </Paper>
      </Flex>
    </Modal>
  );
});

export default ModalBoardArchive;
