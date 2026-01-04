import { useState, memo } from "react";

import { Box, Text, SimpleGrid, Flex } from "@mantine/core";

import { useClickOutside } from "@mantine/hooks";

import { IconColorFilter, IconX } from "@tabler/icons-react";

const MenuCover = memo(() => {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false), ["mouseup"]);

  return (
    <>
      {open ? (
        <Box display="flex">
          <Flex>
            <IconColorFilter size="20px" />
            <Text size="sm" ml="10px" mr="10px">
              Изменить цвет списка
            </Text>
            <IconX
              size="20px"
              onClick={() => {
                setOpen(false);
              }}
            />
          </Flex>
        </Box>
      ) : (
        <Box
          display="flex"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(true);
          }}
        >
          <IconColorFilter size="20px" />
          <Text size="sm" ml="10px">
            Изменить цвет списка
          </Text>
        </Box>
      )}

      {open && (
        <SimpleGrid w="100%" mt="15px" spacing="5px" cols={3} ref={ref}>
          <Box
            bg="white"
            component="div"
            w="50px"
            h="35px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="gray"
            component="div"
            w="50px"
            h="35px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="blue"
            component="div"
            w="50px"
            h="35px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="green"
            component="div"
            w="50px"
            h="35px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="red"
            component="div"
            w="50px"
            h="35px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
          <Box
            bg="pink"
            component="div"
            w="50px"
            h="35px"
            style={{ borderRadius: "10px" }}
            bd="1px solid gray"
          />
        </SimpleGrid>
      )}
    </>
  );
});

export default MenuCover;
