import { Metadata } from "next";
import { Container, Heading, Text } from "@chakra-ui/react";
import Testimonials from "@/components/testimonials/Testimonials";
export const metadata: Metadata = {
  title: "Creative Thought Agency",
  description:
    "Read the blog, share your work, and join the community — Creative Thought Agency.",
};

export default function HomePage() {
  return (
    <Container maxW="4xl" m="auto">
      <Heading as="h1" mt="40" fontSize="4xl" lineHeight="moderate">
        Creative Thought Agency.
      </Heading>
      <Text my="4" fontSize="2xl" lineHeight="1.4" color="fg.muted">
        We design and build digital products people love. Explore the blog for
        notes on frontend and Next.js, publish your own work, and join a
        community of creators.
      </Text>
      <Testimonials />
    </Container>
  );
}
