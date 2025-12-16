import { memo } from "react";

import {
  Box,
  Button,
  Divider,
  AspectRatio,
  Modal,
  SimpleGrid,
} from "@mantine/core";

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
      <SimpleGrid cols={2} spacing="sm" verticalSpacing="xs">
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png"
            alt="Panda"
            style={{
              borderRadius: "10px",
              border: "1px solid gray",
              boxShadow: "",
            }}
          />
        </AspectRatio>
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-3.png"
            alt="Panda"
            style={{ borderRadius: "10px", border: "1px solid gray" }}
          />
        </AspectRatio>
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-7.png"
            alt="Panda"
            style={{ borderRadius: "10px", border: "1px solid gray" }}
          />
        </AspectRatio>
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-9.png"
            alt="Panda"
            style={{ borderRadius: "10px", border: "1px solid gray" }}
          />
        </AspectRatio>
      </SimpleGrid>

      <Divider mt="5px" />

      <SimpleGrid cols={3} spacing="sm" verticalSpacing="xs" mt="10px">
        <Box
          bg="white"
          component="div"
          w="100%"
          h="90px"
          style={{ borderRadius: "10px" }}
          bd="1px solid gray"
        />
        <Box
          bg="gray"
          component="div"
          w="100%"
          h="90px"
          style={{ borderRadius: "10px" }}
          bd="1px solid gray"
        />
        <Box
          bg="blue"
          component="div"
          w="100%"
          h="90px"
          style={{ borderRadius: "10px" }}
          bd="1px solid gray"
        />
        <Box
          bg="green"
          component="div"
          w="100%"
          h="90px"
          style={{ borderRadius: "10px" }}
          bd="1px solid gray"
        />
        <Box
          bg="red"
          component="div"
          w="100%"
          h="90px"
          style={{ borderRadius: "10px" }}
          bd="1px solid gray"
        />
        <Box
          bg="pink"
          component="div"
          w="100%"
          h="90px"
          style={{ borderRadius: "10px" }}
          bd="1px solid gray"
        />
      </SimpleGrid>
      <Button variant="default" mt="35px" w="100%">
        Сохранить
      </Button>
    </Modal>
  );
});

export default ModalChangeBackgrounds;
