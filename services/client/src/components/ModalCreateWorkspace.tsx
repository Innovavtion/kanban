import { memo } from "react";

import { Button, Flex, Modal, Text, Textarea, TextInput } from "@mantine/core";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalCreateWorkspace = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Создание рабочего пространства"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column">
        <Text size="sm" fw={500}>
          Название рабочего пространства
        </Text>
        <TextInput placeholder="Название рабочего пространства" mt="5px" />
      </Flex>
      <Flex direction="column" mt="15px">
        <Text size="sm" fw={500}>
          Описание рабочего пространства
        </Text>
        <Textarea
          autosize
          placeholder="Расскажите участникам команды, для чего используется это рабочее пространство."
          mt="5px"
        />
      </Flex>
      <Flex direction="column" mt="25px">
        <Button variant="default">Создать</Button>
      </Flex>
    </Modal>
  );
});

export default ModalCreateWorkspace;
