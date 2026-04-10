

import React from "react";
import scholarshipdata from "./Scholarshipdata";
import ScholarshipCard from "./Scholarshipcard";

function ScholarshipList() {
  return (
    <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8 p-10 pt-28">
      {scholarshipdata.map((item) => (
        <ScholarshipCard key={item.id} data={item} />
      ))}
    </div>
  );
}

export default ScholarshipList;