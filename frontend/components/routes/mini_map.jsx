import React from "react";
import { withRouter } from "../../util/with_router";
import { mapsReady } from "../../util/maps";

class MiniMap extends React.Component {
    constructor(props) {// (markers = Object.values(locations))
        super(props)
        this.markersArray = [];
        this.state = {
            coordinates: []
        }

        this.placeMarker = this.placeMarker.bind(this);
        this.displayRoute = this.displayRoute.bind(this);
    }
    componentDidMount() {
        if (!mapsReady()) return;
        const mapElement = document.getElementById("minimap");
        const center = { lat: 40.7362791, lng: -73.9941211 }; // NYC a/A Campus

        this.map = new google.maps.Map(mapElement, {
            zoom: 15,
            center: center
        })
        this.directionsService = new google.maps.DirectionsService;
        this.directionsRenderer = new google.maps.DirectionsRenderer({ map: this.map });
        // setTimeout(() => {
        //     this.props.locations.filter(location => location.route_id === parseInt(this.props.match.params.routeId))
        //     .sort((x, y) => Math.sign(x.order > y.order))
        //     .forEach(marker => {
        //         this.placeMarker({
        //             lat: marker.lat, lng: marker.lng
        //         })
        //     })
        // }, 1200);
        const routeId = Number(this.props.match.params.routeId);
        this.props.fetchLocations().then(() =>
            this.props.locations
                .filter(location => location.route_id === routeId)
                .sort((x, y) => x.sequence - y.sequence)
                .forEach(({ lat, lng }) => this.placeMarker({ lat, lng }))
        );
        // setTimeout(() => this.props.locations.filter(marker => {
        //     const that = this
        //     return (marker.route_id === parseInt(that.props.match.params.routeId))
        //         .sort((x, y) => Math.sign(x - y)).forEach(marker => {
        //             return (that.placeMarker({// make this first
        //                 lat: marker.lat,
        //                 lng: marker.lng
        //             }))
        //         })
        // }), 1500);
    }

    componentDidUpdate(prevProps) {
        if (prevProps.markers !== this.props.markers) {
            this.setState({ markers: this.props.markers })
        }
    }

    placeMarker(location) {
        // const l = location;
        const marker = new google.maps.Marker({ position: location });

        marker.setMap(this.map);

        this.markersArray.push(marker);

        // this.previousActions.push({
        //     action: 'mark',
        //     markers: marker
        // })

        if (this.markersArray.length > 1) {
            this.markersArray.forEach(marker => marker.setMap(null));
            const lastPosition = this.markersArray.length - 1;
            this.displayRoute(// make this second
                this.markersArray[0].position,
                this.markersArray[lastPosition].position,
                this.markersArray.slice(1, lastPosition),
                this.directionsService,
                this.directionsRenderer
            )
        }
    }

    displayRoute(origin, destination, midMarkers, directionsService, directionsRender) {
        directionsService.route({
            origin: origin,
            destination: destination,
            waypoints: midMarkers.map(marker => {
                return ({ location: marker.position })
            }),
            travelMode: "BICYCLING",
            avoidTolls: true
        },

            (response, status) => {// callback
                if (status === "OK") {
                    directionsRender.setDirections(response)
                } else {
                    alert(`Something went wrong due to ${status}`)
                }
            })
    }

    render() {
        return (
            <div id="minimap">
                {!mapsReady() && <p className="map-unavailable">The map is unavailable right now.</p>}
            </div>
        )
    }
}

export default withRouter(MiniMap);