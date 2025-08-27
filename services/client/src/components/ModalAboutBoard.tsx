import { Avatar, Flex, Group, Modal, Text, Textarea } from "@mantine/core";
import { IconAlignJustified, IconUser } from "@tabler/icons-react";
import { memo } from "react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalAboutBoard = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Поделиться доской"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Flex>
          <IconUser />
          <Text ml="8px" fw="600">
            Администратор доски
          </Text>
        </Flex>
        <Group>
          <Avatar
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
            radius="xl"
          />
          <Flex direction="column">
            <Text size="sm" fw={500}>
              Nikita Devw
            </Text>
            <Text c="dimmed" size="xs">
              nikitadevw@gmail.com
            </Text>
          </Flex>
        </Group>
        <Flex>
          <IconAlignJustified />
          <Text ml="8px" fw="600">
            Описание
          </Text>
        </Flex>
        <Textarea
          autosize
          placeholder="Расскажите участникам команды, для чего используется эта доска. Будет еще лучше, если вы добавите инструкции по совместной работе."
        />
      </Flex>
    </Modal>
  );
});

export default ModalAboutBoard;
