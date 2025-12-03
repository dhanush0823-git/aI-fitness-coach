"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function UserForm({ onSubmit }) {
  const [data, setData] = useState({});

  function update(k, v) {
    setData({ ...data, [k]: v });
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-card shadow-lg p-6 rounded-2xl">
      <h2 className="text-2xl font-bold mb-4">Your Details</h2>

      <div className="grid grid-cols-2 gap-3">
        {["name","age","gender","height","weight","goal","level","location","diet","medical"]
          .map((field) => (
            <input
              key={field}
              placeholder={field.toUpperCase()}
              className="p-3 rounded-lg bg-accent text-black"
              onChange={(e) => update(field, e.target.value)}
            />
        ))}
      </div>

      <Button className="mt-5 w-full" onClick={() => onSubmit(data)}>
        Generate AI Plan
      </Button>
    </div>
  );
}
