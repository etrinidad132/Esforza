import React from "react";
import RouteBuilder from "./route_builder";

const RouteNew = ({ openModal }) => (
  <RouteBuilder modalType="saveRoute" saveLabel="Save" openModal={openModal} />
);

export default RouteNew;
