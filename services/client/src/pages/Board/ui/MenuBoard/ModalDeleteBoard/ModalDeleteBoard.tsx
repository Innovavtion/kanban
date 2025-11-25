import { memo } from "react";

import { Button, Checkbox, Flex, Input, Modal } from "@mantine/core";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalDeleteBoard = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Удалить доску"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex direction="column" w="100%" gap="10px">
          <Input.Wrapper label="Название доски" w="100%">
            <Input placeholder="Введите название доски, для удаления" />
          </Input.Wrapper>
        </Flex>
        <Flex direction="column" w="100%" gap="10px" mt="10px">
          <Checkbox
            defaultChecked
            label="Возможность восстановить в течении недели"
          />
        </Flex>
        <Button variant="filled" mt="15px" color="red">
          Удалить доску
        </Button>
      </Flex>
    </Modal>
  );
});

export default ModalDeleteBoard;
