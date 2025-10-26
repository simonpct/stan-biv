"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useConfigureForm } from "../use-configure-form";

export function CardsSelect() {
  const { formData, setDesign } = useConfigureForm();
  const [selectedCard, setSelectedCard] = useState<string | null>(formData.design);

  // Update form data when selection changes
  useEffect(() => {
    if (selectedCard) {
      setDesign(selectedCard);
    }
  }, [selectedCard, setDesign]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {["modern", "vintage"].map((design) => (
        <div
          key={design}
          className={`border p-4 rounded-lg hover:shadow-lg cursor-pointer flex items-center gap-4 ${
            selectedCard === design ? "border-zinc-400" : ""
          }`}
          onClick={() => setSelectedCard(design)}
        >
          <Image
            src={`/designs/${design}.svg`}
            alt={`${design} design preview`}
            className="h-auto"
            width={100}
            height={200}
          />
        </div>
      ))}
    </div>
  );
}
