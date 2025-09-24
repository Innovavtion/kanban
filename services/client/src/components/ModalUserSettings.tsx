import { memo } from "react";

import { Avatar, Button, Flex, Input, Modal, Tabs } from "@mantine/core";

interface ModalProps {
  openModal: boolean;
  updateOpenModal: (openModal: boolean) => void;
}

const ModalUserSettings = memo((props: ModalProps) => {
  return (
    <Modal
      opened={props.openModal}
      onClose={() => props.updateOpenModal(false)}
      title="Настройки пользователя"
      yOffset="5.5vh"
      xOffset={0}
      radius="lg"
    >
      <Flex direction="column" gap="md">
        <Tabs defaultValue="user">
          <Tabs.List grow>
            <Tabs.Tab value="user">Профиль</Tabs.Tab>
            <Tabs.Tab value="email">Почта</Tabs.Tab>
            <Tabs.Tab value="password">Пароль</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="user">
            <Flex gap="md" align="center" py="10px">
              <Avatar
                src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
                radius="100px"
                size="150px"
              />
              <Flex direction="column" w="100%">
                <Input.Wrapper label="First Name" w="100%">
                  <Input placeholder="First Name" />
                </Input.Wrapper>
                <Input.Wrapper label="Last Name" w="100%">
                  <Input placeholder="Last Name" />
                </Input.Wrapper>
              </Flex>
            </Flex>
          </Tabs.Panel>
          <Tabs.Panel value="email">
            <Flex gap="md" align="center" py="10px">
              <Flex direction="column" w="100%">
                <Input.Wrapper label="Current Email" w="100%">
                  <Input
                    placeholder="Current Email"
                    value="nikitadevw@gmail.com"
                    disabled
                  />
                </Input.Wrapper>
                <Input.Wrapper label="New Email" w="100%">
                  <Input placeholder="New Email" />
                </Input.Wrapper>
                <Input.Wrapper label="Current Password" w="100%">
                  <Input placeholder="Current Password" />
                </Input.Wrapper>
              </Flex>
            </Flex>
          </Tabs.Panel>
          <Tabs.Panel value="password">
            <Flex gap="md" align="center" py="10px">
              <Flex direction="column" w="100%">
                <Input.Wrapper label="New Password" w="100%">
                  <Input placeholder="New Password" />
                </Input.Wrapper>
                <Input.Wrapper label="Current Password" w="100%">
                  <Input placeholder="Current Password" />
                </Input.Wrapper>
              </Flex>
            </Flex>
          </Tabs.Panel>
        </Tabs>
        <Button>Сохранить</Button>
      </Flex>
    </Modal>
  );
});

export default ModalUserSettings;
