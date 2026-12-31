import React from "react";
import { Link } from "react-router-dom";
import MiniMap from "./mini_map";
import { formatDate, formatTime } from "../../util/format";

class RouteShow extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            locations: this.props.locations
        }
        this.route = this.props.route;
        this.capitalize = this.capitalize.bind(this);
    }

    componentDidMount() {
        this.props.fetchRoute(this.props.match.params.routeId)
    }

    componentDidUpdate(prevProps) {
        if (prevProps.locations !== this.props.locations) {
            this.setState({
                locations: this.props.locations
            })
        }
    }



    userFlair() {
        return (
            <section className="avatar-image blank">
                {/* <h1 className="blank-pic">{this.props.user.username[0].toUpperCase()}</h1> */}
            </section>
        )
    }

    capitalize(string) {
        if (typeof string !== 'string') return ''
        return string.charAt(0).toUpperCase() + string.slice(1)
    }

    render() {
        let output = (this.props.route === undefined) ? null : (
            <div className="route-show-content">
                <div className="route-show-header">
                    <header>{this.props.route.name}</header>
                    <Link to={`/routes/edit/${this.props.route.id}`} className='edit-btn'>Edit</Link>
                </div>
                <div className="route-show-main">
                    <section className="minimap">
                        <MiniMap
                            route={this.props.route}
                            fetchLocations={this.props.fetchLocations}
                            locations={Object.values(this.props.locations)}>
                        </MiniMap>
                    </section>
                    <section className="route-show-stats">
                        <div className="name">
                            {this.userFlair()}
                            <section className="username">
                                By {this.props.user.username}
                                <h3>Created on {formatDate(this.props.route.created_at, { dateStyle: "long" })}</h3>
                            </section>
                        </div>
                        <hr className='hr' />
                        <div className="statistics-one">
                            <section>
                                <h2>{this.props.route.distance} mi</h2>
                                <h3>Distance</h3>
                            </section>

                            <section>
                                <h2>{this.props.route.elevation} ft</h2>
                                <h3>Elevation Gain</h3>
                            </section>

                            <section>
                                <h2>{this.capitalize(this.props.route.route_type)}</h2>
                                <h3>Ride Type</h3>
                            </section>
                        </div>
                        <div className="statistics-two">
                            <h3>Est. Moving Time</h3>
                            <h2>{formatTime(this.props.route.time)}</h2>
                        </div>
                        <hr />
                    </section>
                </div>
            </div>

        )
        return (
            <div className="route-show">
                {output}
            </div>
        )
    }
}

export default RouteShow;