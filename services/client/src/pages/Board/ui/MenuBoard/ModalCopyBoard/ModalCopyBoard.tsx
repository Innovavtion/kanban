import { memo } from "react";

import { Button, Checkbox, Flex, Input, Modal } from "@mantine/core";

import ComboxChangeVisibility from "./ComboxChangeVisibility/ComboxChangeVisibility";
import ComboxWorkspace from "./ComboxWorkspace/ComboxWorkspace";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalCopyBoard = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Копировать доску"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex direction="column" w="100%" gap="10px">
          <Input.Wrapper label="Название" w="100%">
            <Input placeholder="Например, «Название проекта»" />
          </Input.Wrapper>
          <Input.Wrapper label="Рабочее пространство" w="100%">
            <ComboxWorkspace />
          </Input.Wrapper>
          <Input.Wrapper label="Видимость" w="100%">
            <ComboxChangeVisibility />
          </Input.Wrapper>
        </Flex>
        <Flex direction="column" w="100%" gap="10px">
          <Checkbox defaultChecked label="Оставить карточки" />
          <Checkbox defaultChecked label="Оставить шаблоны карточек" />
        </Flex>
        <Button variant="default" mt="15px">
          Создать
        </Button>
      </Flex>
    </Modal>
  );
});

export default ModalCopyBoard;
