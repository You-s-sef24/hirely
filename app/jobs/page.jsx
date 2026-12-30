"use client";

import JobsList from "@/components/JobsList";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SearchIcon } from "lucide-react";
import { useState } from "react";

export default function JobsPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <h1 className="font-bold text-xl mb-4">Open roles</h1>
      <InputGroup className={"h-12 bg-white"}>
        <InputGroupInput
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          placeholder="Search..."
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>

      <JobsList search={search} />
    </div>
  );
}
