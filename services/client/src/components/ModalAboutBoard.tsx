import { Flex, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

export default function () {
  const [openm, { open, close }] = useDisclosure(false);

  return (
    <Modal
      opened={openm}
      onClose={close}
      title="Поделиться доской"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md"></Flex>
    </Modal>
  );
}
