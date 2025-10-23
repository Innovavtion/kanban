import { forwardRef, useState } from "react";

import ModalUserSettings from "./ModalUserSettings/ModalUserSettings";

import { useFullscreen } from "@mantine/hooks";

import {
  Group,
  Avatar,
  Text,
  Menu,
  UnstyledButton,
  ActionIcon,
  useMantineColorScheme,
  useComputedColorScheme,
  Indicator,
  Divider,
  Flex,
} from "@mantine/core";

import {
  IconLogout2,
  IconSettings,
  IconSun,
  IconMoon,
  IconBrowserMaximize,
} from "@tabler/icons-react";

interface UserButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  image: string;
  name: string;
  email: string;
  icon?: React.ReactNode;
}

const UserButton = forwardRef<HTMLButtonElement, UserButtonProps>(
  ({ image, name, email, icon, ...others }: UserButtonProps, ref) => (
    <UnstyledButton
      ref={ref}
      style={{
        padding: "var(--mantine-spacing-md)",
        color: "var(--mantine-color-text)",
        borderRadius: "var(--mantine-radius-sm)",
      }}
      {...others}
      p={0}
    >
      <Group>
        <Indicator size={15} withBorder processing>
          <Avatar src={image} radius="xl" size="30px" />
        </Indicator>
      </Group>
    </UnstyledButton>
  )
);

export default function MenuUserAvatar() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  const [openModaUserSettings, setModalUserSettings] = useState(false);

  const { toggle } = useFullscreen();

  return (
    <>
      <ModalUserSettings
        openModal={openModaUserSettings}
        updateOpenModal={setModalUserSettings}
      />
      <Menu position="bottom-end">
        <Menu.Target>
          <UserButton
            image="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-9.png"
            name="Nikita Devw"
            email="nikitadevw@gmail.com"
          />
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Label>User</Menu.Label>
          <Menu.Item>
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
          </Menu.Item>
          <Divider />
          <Menu.Item
            leftSection={<IconSettings size={14} />}
            onClick={() => setModalUserSettings(true)}
          >
            Settings
          </Menu.Item>
          <Menu.Item color="red" leftSection={<IconLogout2 size={14} />}>
            Logout
          </Menu.Item>
          <Divider />
          <Menu.Label>Application</Menu.Label>
          <Group justify="flex-start" grow mx="xs" my="5px" gap="5px">
            <ActionIcon
              onClick={() =>
                setColorScheme(
                  computedColorScheme === "light" ? "dark" : "light"
                )
              }
              variant="default"
              aria-label="Theme set"
              style={{ border: "none", background: "none" }}
            >
              {computedColorScheme === "dark" ? (
                <IconMoon stroke={1.5} />
              ) : (
                <IconSun stroke={1.5} />
              )}
            </ActionIcon>
            <ActionIcon
              onClick={() => toggle()}
              variant="default"
              style={{ border: "none", background: "none" }}
            >
              <IconBrowserMaximize />
            </ActionIcon>
          </Group>
        </Menu.Dropdown>
      </Menu>
    </>
  );
}
