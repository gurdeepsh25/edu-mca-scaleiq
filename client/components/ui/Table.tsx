"use client";

import { ReactNode } from "react";

const Th = ({ children }: { children: ReactNode }) => (
  <th className="p-2 text-left text-muted text-[12px] font-semibold">{children}</th>
);

const Td = ({ children }: { children: ReactNode }) => (
  <td className="p-2 text-left font-semibold text-sm place-items-start">
    {children}
  </td>
);

type TableProps = {
  headers: ReactNode[];
  rows: ReactNode[][];
};

export default function Table({ headers, rows }: TableProps) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          {headers.map((item, i) => (
            <Th key={i}>{item}</Th>
          ))}
        </tr>
      </thead>

      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <Td key={cellIndex}>{cell}</Td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
