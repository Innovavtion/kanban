import { memo } from "react";

import ComboxChangeVisibility from "./ComboxChangeVisibility/ComboxChangeVisibility";

import {
  AspectRatio,
  Box,
  Button,
  Flex,
  Modal,
  SimpleGrid,
  Text,
  TextInput,
} from "@mantine/core";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalWorkspaceBoard = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Создать доску"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column">
        <AspectRatio ratio={1080 / 720} maw={235} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png"
            alt="Panda"
            style={{ borderRadius: "10px" }}
          />
        </AspectRatio>
        <Text mt="15px" size="sm" fw={500}>
          Фон
        </Text>
        <SimpleGrid cols={4} spacing="sm" verticalSpacing="xs" mt="5px">
          <AspectRatio ratio={1080 / 720} maw={150} mx="auto">
            <img
              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png"
              alt="Panda"
              style={{ borderRadius: "10px" }}
            />
          </AspectRatio>
          <AspectRatio ratio={1080 / 720} maw={150} mx="auto">
            <img
              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-3.png"
              alt="Panda"
              style={{ borderRadius: "10px" }}
            />
          </AspectRatio>
          <AspectRatio ratio={1080 / 720} maw={150} mx="auto">
            <img
              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-7.png"
              alt="Panda"
              style={{ borderRadius: "10px" }}
            />
          </AspectRatio>
          <AspectRatio ratio={1080 / 720} maw={150} mx="auto">
            <img
              src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-9.png"
              alt="Panda"
              style={{ borderRadius: "10px" }}
            />
          </AspectRatio>
        </SimpleGrid>

        <SimpleGrid cols={6} spacing="sm" verticalSpacing="xs">
          <Box
            bg="white"
            component="div"
            w="100%"
            h="45px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="gray"
            component="div"
            w="100%"
            h="45px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="blue"
            component="div"
            w="100%"
            h="45px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="green"
            component="div"
            w="100%"
            h="45px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="red"
            component="div"
            w="100%"
            h="45px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="pink"
            component="div"
            w="100%"
            h="45px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
        </SimpleGrid>
        <Text mt="15px" size="sm" fw={500}>
          Заголовок доски
        </Text>
        <TextInput placeholder="Заголовок доски" mt="5px" />
        <Text mt="15px" size="sm" fw={500}>
          Видимость
        </Text>
        <ComboxChangeVisibility />
        <Button variant="default" mt="25px">
          Создать
        </Button>
      </Flex>
    </Modal>
  );
});

export default ModalWorkspaceBoard;
