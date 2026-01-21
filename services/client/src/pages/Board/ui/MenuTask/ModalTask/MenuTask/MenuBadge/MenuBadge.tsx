import { useState, memo } from "react";

import { useClickOutside } from "@mantine/hooks";

import {
  ActionIcon,
  Box,
  Button,
  Checkbox,
  Flex,
  Group,
  Text,
} from "@mantine/core";

import { IconEdit, IconTag, IconX } from "@tabler/icons-react";

const MenuBadge = memo(() => {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false), ["mouseup"]);

  return (
    <>
      {open ? (
        <Box display="flex">
          <Group flex="1" justify="space-between">
            <Box display="flex">
              <IconTag size="20px" />
              <Text size="sm" ml="10px">
                Изменить метки
              </Text>
            </Box>
            <IconX
              size="20px"
              onClick={() => {
                setOpen(false);
              }}
            />
          </Group>
        </Box>
      ) : (
        <Box
          display="flex"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
        >
          <IconTag size="20px" />
          <Text size="sm" ml="10px">
            Изменить метки
          </Text>
        </Box>
      )}

      {open && (
        <Flex
          direction="column"
          mt="5px"
          ref={ref}
          w="200px"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <Flex justify="space-between" mt="10px">
            <Checkbox mr="5px" defaultChecked />
            <Box
              bg="orange"
              w="100%"
              h="20px"
              pl="3px"
              style={{ borderRadius: "3px" }}
            >
              <Text ta="center" h="100%">
                JavaScript
              </Text>
            </Box>
            <ActionIcon variant="default" size="20px" ml="5px">
              <IconEdit size="15.5px" />
            </ActionIcon>
          </Flex>
          <Flex justify="space-between" mt="10px">
            <Checkbox mr="5px" defaultChecked />
            <Box
              bg="blue"
              w="100%"
              h="20px"
              pl="3px"
              style={{ borderRadius: "3px" }}
            >
              <Text ta="center" h="100%">
                React
              </Text>
            </Box>
            <ActionIcon variant="default" size="20px" ml="5px">
              <IconEdit size="15.5px" />
            </ActionIcon>
          </Flex>
          <Button variant="default" mt="15px" size="xs">
            Создать новую метку
          </Button>
        </Flex>
      )}
    </>
  );
});

export default MenuBadge;
