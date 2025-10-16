import { Link } from "react-router";

import { useForm } from "@mantine/form";

import {
  Button,
  Center,
  Divider,
  Fieldset,
  Group,
  PasswordInput,
  Space,
  Text,
  TextInput,
} from "@mantine/core";

import {
  IconAt,
  IconLock,
  IconBrandGoogleFilled,
  IconBrandYandex,
} from "@tabler/icons-react";

import styles from "./signin.module.css";

export default function SignIn() {
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid password",
    },
  });

  return (
    <Center className={styles.Center}>
      <Fieldset legend="Signin" radius="md" className={styles.Form}>
        <Space h="md" />
        <form onSubmit={form.onSubmit((values) => console.log(values))}>
          <TextInput
            label="Email"
            placeholder="your@email.com"
            key={form.key("email")}
            {...form.getInputProps("email")}
            leftSection={<IconAt size={16} />}
          />
          <PasswordInput
            label="Password"
            placeholder="password"
            key={form.key("password")}
            {...form.getInputProps("password")}
            leftSection={<IconLock size={16} />}
          />
          <Group justify="space-between" mt="md">
            <Link className={styles.Link} to="/signup">
              <Text size="sm" c="blue">
                Don't have an account?
              </Text>
            </Link>
            <Button type="submit">Signin</Button>
          </Group>
          <Divider my="lg" label="OR" labelPosition="center" />
          <Group justify="space-between" grow>
            <Button
              leftSection={<IconBrandGoogleFilled size={21} />}
              variant="subtle"
              c="blue"
            >
              Google
            </Button>
            <Button
              leftSection={<IconBrandYandex size={23} />}
              variant="subtle"
              c="blue"
            >
              Yandex
            </Button>
          </Group>
        </form>
      </Fieldset>
    </Center>
  );
}
