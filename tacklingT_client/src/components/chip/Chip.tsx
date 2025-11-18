import React, { useState } from "react";

interface chipObject {
    id:any,
    name:any;
}

interface ChipsProps {
  data: chipObject[];
  selectedValueId?: number;
  onSelect: (selData: any) => void;
}

const Chip: React.FC<ChipsProps> = ({
  data,
  selectedValueId,
  onSelect,
}) => {
  const [selectedId, setSelectedId] = useState<number | undefined>(selectedValueId);

  const handleSelect = (selData: any) => {
    setSelectedId(selData.id);
    onSelect(selData);
  };

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {data.map((value) => {
        const isSelected = selectedId === value.id;
        return (
          <button
            key={value.id}
            type="button"
            onClick={() => handleSelect(value)}
            className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-all duration-200 
              ${isSelected
                ? "bg-blue-600 text-white border-blue-600"
                : "border-gray-400 text-gray-700 hover:border-blue-400 hover:text-blue-600"
              }`}
          >
            {value.name}
          </button>
        );
      })}
    </div>
  );
};

export default Chip;
