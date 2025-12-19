import { memo } from "react";

import {
  ActionIcon,
  Box,
  Checkbox,
  Flex,
  Modal,
  Select,
  Text,
} from "@mantine/core";

import { IconAlignJustified, IconDots, IconX } from "@tabler/icons-react";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalTask = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      withCloseButton={false}
      yOffset="5.5vh"
      xOffset={0}
      radius="md"
      padding="0px"
      size="lg"
    >
      <Flex
        justify="space-between"
        align="center"
        bg="orange"
        p="25px"
        pt="15px"
      >
        <Select
          data={["Нужно сделать", "В процессе", "Готово"]}
          defaultValue={"Готово"}
          checkIconPosition="right"
          radius="lg"
        />
        <Flex gap="xs">
          <ActionIcon variant="subtle" color="white" size="lg" radius="lg">
            <IconDots size="20px" />
          </ActionIcon>
          <ActionIcon
            variant="subtle"
            color="white"
            size="lg"
            onClick={() => props.updateOpenModal(false)}
            radius="lg"
          >
            <IconX size="20px" />
          </ActionIcon>
        </Flex>
      </Flex>
      <Box p="25px">
        <Flex align="center" gap="xs">
          <Checkbox radius="xl" variant="outline" mt="3px" />
          <Text size="25px" fw={700}>
            Разработка прототипа сайта
          </Text>
        </Flex>
        <Flex align="center" gap="xs" mt="20px">
          <IconAlignJustified />
          <Text size="15px" fw={700}>
            Описание
          </Text>
        </Flex>
      </Box>
    </Modal>
  );
});

export default ModalTask;
