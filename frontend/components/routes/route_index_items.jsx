import React from "react";
import { Link } from "react-router-dom";
import { withRouter } from "../../util/with_router";
import { formatTime } from "../../util/format";
import { thumbnailUrl } from "../../util/maps";

class RouteIndexItem extends React.Component {
    constructor(props) {
        super(props)// route, updateRoute, destroyRoute, key
        this.destroyRoute = this.destroyRoute.bind(this)
        this.updateRoute = this.updateRoute.bind(this)
    }


    destroyRoute() {
        this.props.destroyRoute(this.props.route.id)
        // alert("delete button is working")
    }

    updateRoute() {
        // alert("update button is working")
        this.props.history.push(`/routes/edit/${this.props.route.id}`);
        //link to update route page
        // this.props.updateRoute()
    }

    render() {
        return (
            <>
                <div className="route-index-item-container">
                    {/* <h1>Hello from Route Index Items</h1> */}
                    {/* <i className="fas fa-wrench" ><Link to={`/routes/edit/${this.props.route.id}`}></Link></i> */}
                    <i className="fas fa-wrench" onClick={this.updateRoute}></i>
                    <i className="fas fa-times" onClick={this.destroyRoute}></i>
                    <Link to={`/routes/${this.props.route.id}`}>
                        <img className="map-thumbnail" src={thumbnailUrl(this.props.route.thumbnail)} alt="" />
                    </Link>
                    {/* MAP WILL GO HERE*/}
                    {/* EDIT AND DELETE ICONS WILL GO HERE */}
                    <div className="route-index-item-stats">
                        <ul className="route-index-ul">
                            <div className="route-name">
                                <Link to={`/routes/${this.props.route.id}`}>{this.props.route.name}</Link>
                            </div>

                            <div className="stat-list">
                                <section>
                                    <h2>{this.props.route.distance}
                                        <abbr title="Miles"> mi</abbr><br />
                                        <label>Distance</label>
                                    </h2>
                                </section>

                                <section>
                                    <h2>{this.props.route.elevation}
                                        <abbr title="Feet"> ft</abbr><br />
                                        <label>Elevation</label>
                                    </h2>
                                </section>
                            </div>
                            <label>Est. Moving Time  </label>
                            {formatTime(this.props.route.time)}
                        </ul>
                    </div>
                </div>
            </>
        )
    }
}


export default withRouter(RouteIndexItem);