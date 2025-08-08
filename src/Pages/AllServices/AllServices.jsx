import React from "react";
import { Suspense } from "react";
import AllServicesList from "./AllServicesList";

const AllServices = () => {
  const allServicesPromise = fetch("http://localhost:3000/allServices").then(
    (res) => res.json()
  );

  return (
    <div>
      <Suspense fallback={"Loading...."}>
        <AllServicesList
          allServicesPromise={allServicesPromise}
        ></AllServicesList>
      </Suspense>
    </div>
  );
};

export default AllServices;
