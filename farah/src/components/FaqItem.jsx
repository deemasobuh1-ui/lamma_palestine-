import { useState } from "react";

function FaqItem({ number, question, answer, category, searchText, selectedCategory, startOpen = false }) {
  const [isOpen, setIsOpen] = useState(startOpen);

  if (!question.includes(searchText)) {
    return null;
  }

  if (selectedCategory !== "الكل" && selectedCategory !== category) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl border border-[#D9C6AA] mb-3">
      <button
        className="w-full flex justify-between items-center px-5 py-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}>
        <span className="font-bold text-sm">{number}. {question}</span>
        <span className="text-[#702D3D]">{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <p className="px-5 pb-4 pt-3 text-sm border-t border-[#F6F0E7]">{answer}</p>
      )}
    </div>
  );
}
export default FaqItem;