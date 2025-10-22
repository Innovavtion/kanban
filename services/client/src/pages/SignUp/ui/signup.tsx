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
  IconBrandGoogleFilled,
  IconBrandYandex,
  IconLock,
} from "@tabler/icons-react";

import styles from "./signup.module.css";

export function SignUp() {
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      firstName: (value) => (value.length > 2 ? null : "Write First Name"),
      lastName: (value) => (value.length > 2 ? null : "Write Last Name"),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid password",
      confirmPassword: (value, values) =>
        value !== values.password ? null : "Password did not match",
    },
  });

  return (
    <Center className={styles.Center}>
      <Fieldset legend="Signup" className={styles.Form}>
        <Space h="md" />
        <form onSubmit={form.onSubmit((values) => console.log(values))}>
          <Group justify="space-between" grow>
            <TextInput
              label="First Name"
              placeholder="first name"
              key={form.key("firstName")}
              {...form.getInputProps("firstName")}
            />

            <TextInput
              label="Last Name"
              placeholder="last name"
              key={form.key("lastName")}
              {...form.getInputProps("lastName")}
            />
          </Group>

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

          <PasswordInput
            label="Confirm Password"
            placeholder="confirm password"
            key={form.key("confirmPassword")}
            {...form.getInputProps("confirmPassword")}
            leftSection={<IconLock size={16} />}
          />

          <Group justify="space-between" mt="md">
            <Link className={styles.Link} to="/signin">
              <Text size="sm" c="blue">
                You have an account?
              </Text>
            </Link>

            <Button type="submit">Signup</Button>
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
