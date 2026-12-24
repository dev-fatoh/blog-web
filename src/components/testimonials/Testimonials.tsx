"use client";

import { useEffect, useState } from "react";
import { Box, Flex, Heading, Image, Text } from "@chakra-ui/react";

type User = {
  name: string;
  email: string;
  photoUrl?: string | null;
};

export default function Testimonials() {
  const [users, setUsers] = useState<User[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/users");
        if (!res.ok) throw new Error("Failed to load users");
        const data = (await res.json()) as User[];
        if (!cancelled) setUsers(Array.isArray(data) ? data : []);
      } catch {
        if (!cancelled) setUsers([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (users.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % users.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [users.length]);

  const user = users[index];

  return (
    <Box mt="16">
      <Heading as="h2" size="lg" mb="8" textAlign="center">
        Testimonials
      </Heading>

      <Box position="relative" overflow="hidden" p="8" minH="280px">
        <Flex
          key={user?.name ?? "empty"}
          direction="column"
          align={{ base: "center", md: "center" }}
          justify="center"
          gap="6"
          css={{ animation: "fadeSlideIn 0.4s ease-out" }}
        >
          {loading ? (
            <Text color="fg.muted">Loading...</Text>
          ) : user ? (
            <>
              <Flex
                flexShrink={0}
                w="120px"
                h="120px"
                borderRadius="full"
                overflow="hidden"
                borderWidth="2px"
                borderColor="border"
              >
                {user.photoUrl ? (
                  <Image
                    src={user.photoUrl}
                    alt={user.name}
                    w="full"
                    h="full"
                    objectFit="cover"
                  />
                ) : (
                  <Flex
                    w="full"
                    h="full"
                    align="center"
                    justify="center"
                    color="brand.fg"
                    fontSize="3xl"
                    fontWeight="bold"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </Flex>
                )}
              </Flex>
              <Box textAlign="center">
                <Text fontWeight="bold" fontSize="xl">
                  {user.name}
                </Text>
                <Text color="fg.muted" fontSize="md">
                  {user.email}
                </Text>
              </Box>
            </>
          ) : (
            <Text color="fg.muted">No users yet.</Text>
          )}
        </Flex>

        {users.length > 1 && (
          <Flex
            position="absolute"
            bottom="4"
            left="0"
            right="0"
            justify="center"
            gap="2"
          >
            {users.map((u, i) => (
              <Box
                key={`${u.name}-${i}`}
                w="8px"
                h="8px"
                borderRadius="full"
                bg={i === index ? "brand.solid" : "border"}
                transition="background-color 0.2s ease"
              />
            ))}
          </Flex>
        )}
      </Box>
    </Box>
  );
}
