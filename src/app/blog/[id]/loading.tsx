import { Box, Flex, Skeleton } from "@chakra-ui/react";

export default function Loading() {
  return (
    <Flex
      minH="100vh"
      direction={{ base: "column", lgTo2xl: "row" }}
      align="center"
      gap={{ base: "10", md: "20" }}
      p={{ base: "3", md: "6" }}
      maxW="container.2xl"
      mx="auto"
      width="full"
      mt={{ base: "10", md: "20" }}
    >
      <Box
        flex="1"
        width={{ base: "full", smToMd: "xl", mdToLg: "2xl" }}
        aspectRatio="1"
        borderRadius="md"
        overflow="hidden"
      >
        <Skeleton height="100%" width="full" variant="shine" />
      </Box>
      <Box flex={{ base: "1", lg: "1.5" }} width="full">
        <Skeleton height="40px" width="80%" mb="8" variant="shine" />
        <Flex align="center" gap="4" mb="8">
          <Skeleton borderRadius="full" w="48px" h="48px" variant="shine" />
          <Box flex="1">
            <Skeleton height="16px" width="60%" mb="2" variant="shine" />
            <Skeleton height="12px" width="40%" variant="shine" />
          </Box>
        </Flex>
        <Skeleton height="20px" width="full" mb="3" variant="shine" />
        <Skeleton height="20px" width="full" mb="3" variant="shine" />
        <Skeleton height="20px" width="90%" mb="3" variant="shine" />
        <Skeleton height="20px" width="full" mb="3" variant="shine" />
        <Skeleton height="20px" width="70%" variant="shine" />
      </Box>
    </Flex>
  );
}
