"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Box, Button } from "@chakra-ui/react";

export default function ScrollIndicator() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    if (scrolled) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };

  return (
    <Box position="fixed" bottom="4" right="4" zIndex="1000">
      <Button
        onClick={handleClick}
        aria-label={scrolled ? "Scroll to top" : "Scroll to bottom"}
        variant="outline"
        borderRadius="full"
        p="2"
        bg="bg.inverted"
        color="fg.inverted"
        borderColor="border"
        _hover={{ bg: "bg.inverted", color: "fg.inverted", borderColor: "border" }}
      >
        {scrolled ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
      </Button>
    </Box>
  );
}
