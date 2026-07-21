"use client";

import React, { JSX } from "react";
import { ComponentProps } from "lib/component-props";
import { SearchProperty as SearchPropertyAtom } from "@mhadm/ui-kit";
import { SearchData } from "../../mh-web-core/ui-kit/src/components/atoms/SearchProperty/types";

export type SearchPropertyComponentProps = ComponentProps & {
  params?: {
    isEdit?: string;
  };
};

export const Default = (props: SearchPropertyComponentProps): JSX.Element => {
  const isEdit = props.params?.isEdit === "1" || props.params?.isEdit === "true";

  const handleSearch = (data: SearchData) => {
    console.log("Sitecore SearchProperty search submitted:", data);
    // Here we can trigger router redirect to search result page with query parameters
    const query = new URLSearchParams({
      destination: data.destination || "",
      checkIn: data.checkIn || "",
      checkOut: data.checkOut || "",
      rooms: String(data.rooms),
      adults: String(data.adults),
      children: String(data.children),
    });
    if (data.selectedExperience) {
      query.set("experience", data.selectedExperience);
    }
    window.location.href = `/properties?${query.toString()}`;
  };

  return (
    <div className="w-full">
      <SearchPropertyAtom isEdit={isEdit} onSearch={handleSearch} />
    </div>
  );
};

export default Default;
