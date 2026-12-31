import React from "react";
import RouteBuilder from "./route_builder";

const RouteEdit = (props) => {
  const { currentRoute, previousMarkers, openModal, match, fetchRoute, fetchLocations } = props;
  const routeId = Number(match.params.routeId);

  const loadPoints = async () => {
    const [, { locations }] = await Promise.all([fetchRoute(routeId), fetchLocations()]);
    return Object.values(locations)
      .filter((location) => location.route_id === routeId)
      .sort((x, y) => x.sequence - y.sequence)
      .map(({ lat, lng }) => ({ lat, lng }));
  };

  return (
    <RouteBuilder
      modalType="updateRoute"
      saveLabel="Save Changes"
      openModal={openModal}
      loadPoints={loadPoints}
      currentRoute={currentRoute}
      previousMarkers={previousMarkers}
    />
  );
};

export default RouteEdit;
