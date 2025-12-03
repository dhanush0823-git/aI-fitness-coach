"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const QUOTES = [
  "Your body can stand almost anything. It's your mind you have to convince.",
  "Push harder than yesterday if you want a different tomorrow.",
  "The pain you feel today will be the strength you feel tomorrow.",
  "Discipline will take you places motivation can’t.",
  "Small steps every day lead to big results.",
  "You don’t find willpower, you create it.",
  "Act like the person you want to become.",
  "The only bad workout is the one you didn’t do."
];

export default function MotivationHeader() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % QUOTES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full text-center mt-5 h-12 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.6 }}
          className="text-lg font-semibold tracking-wide text-primary"
        >
          {QUOTES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
