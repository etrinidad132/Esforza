import React from "react";
import { Link } from 'react-router-dom';
import RouteIndexItem from "./route_index_items"

class RouteIndex extends React.Component {
    constructor(props) {// routes, currentUser, fetchRoutes, fetchRoute, createRoute, updateRoute, destroyRoute
        super(props)
        this.state = {}

        // this.deleteRender = this.deleteRender.bind(this)
    }

    componentDidMount() {
        this.props.fetchRoutes()
        this.props.fetchLocations()
    }
    
    // componentDidUpdate() {
    //     this.props.fetchRoutes()
    // }

    // componentWillUpdate() {
    //     this.props.fetchRoutes()
    // }



    // deleteRender(routeId) {
    //     return ((routeId) => {
    //         this.setState({ state: this.state })
    //         return (this.props.destroyRoute(routeId))
    //     })
    // }

    render() {
        const indexItems = this.props.routes.map(route => {
            return (
                <RouteIndexItem
                    key={route.id}
                    route={route}
                    updateRoute={this.props.updateRoute}
                    destroyRoute={this.props.destroyRoute}
                    // destroyRoute={this.deleteRender}


                />
            )
        })

        return (
            <>
                <div className="route-container">
                    <header className="route-header">
                        <h1>My Routes</h1>
                        <Link className="button-main" to="/routes/new">Create New Route</Link>
                    </header>
                    <div className="route-index">
                        {indexItems}
                    </div>
                    {/* <h1>Hello from Route Index</h1> */}
                </div>
            </>
        )
    }
}

export default RouteIndex;
