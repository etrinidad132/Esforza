import React from "react";
import { Link } from "react-router-dom";
import Modal from "../modal/modal";
import { formatTime } from "../../util/format";
import {
  MAX_POINTS,
  createMap,
  createMarker,
  drawLines,
  findRoute,
  mapsReady,
  routeClimb,
  routeMiles,
  routeThumbnail,
} from "../../util/maps";

const MILES_PER_HOUR = 4.43;

const emptyRoute = {
  coordinatesArray: [],
  create: false,
  distance: null,
  time: null,
  elevation: null,
  thumbnail: null,
  error: "",
};

// The map screen shared by the new route and edit route pages.
// Click the map to add points, and Google finds the route between them.
class RouteBuilder extends React.Component {
  constructor(props) {
    super(props);
    this.state = emptyRoute;

    this.mapRef = React.createRef();
    this.markers = [];
    this.undone = [];
    this.lines = [];
    this.latestDraw = 0;

    this.undo = this.undo.bind(this);
    this.redo = this.redo.bind(this);
    this.clear = this.clear.bind(this);
    this.save = this.save.bind(this);
  }

  componentDidMount() {
    if (!mapsReady()) return;
    this.map = createMap(this.mapRef.current, 13);
    this.map.addListener("click", ({ latLng }) => {
      this.undone = [];
      this.addPoints([latLng.toJSON()]);
    });
    this.props.loadPoints?.().then((points) => this.addPoints(points));
  }

  componentWillUnmount() {
    this.latestDraw++; // ignore any answer still on its way
  }

  addPoints(points) {
    if (this.markers.length + points.length > MAX_POINTS) {
      return this.setState({ error: `A route can have up to ${MAX_POINTS} points.` });
    }
    this.markers.push(...points.map((point) => createMarker(this.map, point)));
    this.drawRoute();
  }

  async drawRoute() {
    const draw = ++this.latestDraw;
    const points = this.markers.map((marker) => marker.getPosition().toJSON());

    if (points.length < 2) {
      this.removeLines();
      return this.setState(emptyRoute);
    }

    this.setState({ create: false, error: "" });
    try {
      const route = await findRoute(points);
      const [elevation, thumbnail] = await Promise.all([
        routeClimb(route),
        routeThumbnail(route),
      ]);
      // A newer click has already replaced this route
      if (draw !== this.latestDraw) return;

      this.removeLines();
      this.lines = drawLines(this.map, route);
      const miles = routeMiles(route);
      this.setState({
        coordinatesArray: points.map((point, sequence) => ({ ...point, sequence })),
        create: true,
        distance: miles.toFixed(2),
        time: Math.round((miles / MILES_PER_HOUR) * 3600),
        elevation,
        thumbnail,
      });
    } catch (error) {
      console.error(error);
      if (draw !== this.latestDraw) return;
      this.setState({ error: "Google couldn't find a route there. Try undoing the last point." });
    }
  }

  removeLines() {
    this.lines.forEach((line) => line.setMap(null));
    this.lines = [];
  }

  undo() {
    const marker = this.markers.pop();
    if (!marker) return;
    marker.setMap(null);
    this.undone.push(marker);
    this.drawRoute();
  }

  redo() {
    const marker = this.undone.pop();
    if (!marker) return;
    marker.setMap(this.map);
    this.markers.push(marker);
    this.drawRoute();
  }

  clear() {
    this.markers.forEach((marker) => marker.setMap(null));
    this.markers = [];
    this.undone = [];
    this.drawRoute();
  }

  save(e) {
    e.preventDefault();
    this.props.openModal(this.props.modalType);
  }

  render() {
    const { create, distance, elevation, error, time } = this.state;

    return (
      <div>
        <Modal
          routeInfo={this.state}
          prevRoute={this.props.currentRoute}
          previousMarkers={this.props.previousMarkers}
        />
        <div>
          <div className="route-navbar">
            <nav className="route-navbar-left">
              <Link className="logo" to="/dashboard">ESFORZA</Link>
              <h1>ROUTE BUILDER</h1>
            </nav>

            <nav>
              <Link className="exit" to="/routes">Exit Builder</Link>
            </nav>
          </div>

          <div className="route-toolbar">
            <div className="route-toolbar-left">
              <div className="toolbar-btn" onClick={this.undo}>
                <div className="toolbar-btn-icon"><i className="fas fa-undo-alt"></i></div>
                <div className="toolbar-btn-label">Undo</div>
              </div>

              <div className="toolbar-btn" onClick={this.redo}>
                <div className="toolbar-btn-icon"><i className="fas fa-redo-alt"></i></div>
                <div className="toolbar-btn-label">Redo</div>
              </div>

              <div className="toolbar-btn" onClick={this.clear}>
                <div className="toolbar-btn-icon"><i className="fas fa-times"></i></div>
                <div className="toolbar-btn-label">Clear</div>
              </div>
            </div>

            <span className="route-error" role="alert">{error}</span>

            <div>
              <button
                className={`btn ${create ? "" : "disabled"}`}
                disabled={!create}
                onClick={this.save}
              >
                {this.props.saveLabel}
              </button>
            </div>
          </div>
        </div>

        <div id="map" ref={this.mapRef}>
          {!mapsReady() && <p className="map-unavailable">The map is unavailable right now.</p>}
        </div>
        <div id="stat-panel">
          <ul className="statistics">
            <label>Estimated Moving Time
              <li id="time">{time !== null && formatTime(time)}</li>
            </label>

            <label>Distance
              <li id="distance">{distance !== null && `${distance} mi`}</li>
            </label>

            <label>Elevation Gain
              <li id="elevation">{elevation !== null && `${elevation} ft`}</li>
            </label>
            <li id="extender"></li>
          </ul>
        </div>
      </div>
    );
  }
}

export default RouteBuilder;
