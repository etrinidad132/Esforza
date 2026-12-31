import React from "react";
import { withRouter } from "../../util/with_router";
import { createMap, createMarker, drawLines, findRoute, mapsReady } from "../../util/maps";

// The read-only map on a route's page
class MiniMap extends React.Component {
  constructor(props) {
    super(props);
    this.mapRef = React.createRef();
  }

  async componentDidMount() {
    if (!mapsReady()) return;
    const map = createMap(this.mapRef.current, 15);
    const routeId = Number(this.props.match.params.routeId);

    await this.props.fetchLocations();
    const points = this.props.locations
      .filter((location) => location.route_id === routeId)
      .sort((x, y) => x.sequence - y.sequence)
      .map(({ lat, lng }) => ({ lat, lng }));

    points.forEach((point) => createMarker(map, point));
    if (points.length > 0) map.setCenter(points[0]);
    if (points.length < 2) return;

    try {
      drawLines(map, await findRoute(points));
    } catch (error) {
      console.error(error); // the pins still show where the route goes
    }
  }

  render() {
    return (
      <div id="minimap" ref={this.mapRef}>
        {!mapsReady() && <p className="map-unavailable">The map is unavailable right now.</p>}
      </div>
    );
  }
}

export default withRouter(MiniMap);
