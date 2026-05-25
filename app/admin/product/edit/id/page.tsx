"use client";

import { useParams } from "next/navigation";

export default function EditBarang() {

  const params = useParams();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Edit Barang ID: {params.id}
      </h1>
    </div>
  );
}