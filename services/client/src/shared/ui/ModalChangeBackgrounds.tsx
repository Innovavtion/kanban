import { memo } from "react";

import { AspectRatio, Modal, SimpleGrid } from "@mantine/core";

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
            style={{ borderRadius: "10px" }}
          />
        </AspectRatio>
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-3.png"
            alt="Panda"
            style={{ borderRadius: "10px" }}
          />
        </AspectRatio>
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-7.png"
            alt="Panda"
            style={{ borderRadius: "10px" }}
          />
        </AspectRatio>
        <AspectRatio ratio={1080 / 720} maw={300} mx="auto">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-9.png"
            alt="Panda"
            style={{ borderRadius: "10px" }}
          />
        </AspectRatio>
      </SimpleGrid>
    </Modal>
  );
});

export default ModalChangeBackgrounds;
