import React from 'react';

export function formatText(text) {
  if (typeof text !== 'string') return text;
  
  // Split by **text** to extract bolded parts
  const parts = text.split(/(\*\*.*?\*\*)/g);
  
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="text-highlight">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
