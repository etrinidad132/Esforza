import React from 'react';
import { withRouter } from "../../util/with_router";

class RouteUpdate extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            id: props.prevRoute.id,
            user_id: props.currentUser.id,
            name: props.prevRoute.name,
            description: props.prevRoute.description,
            distance: props.routeInfo.distance,
            time: props.routeInfo.time,
            elevation: props.routeInfo.elevation,
            thumbnail: props.routeInfo.thumbnail,
            activity_type: props.prevRoute.activity_type,
            route_type: props.prevRoute.route_type
        }

        this.handleSubmit = this.handleSubmit.bind(this);
        this.update = this.update.bind(this);
    }

    async handleSubmit(e) {
        e.preventDefault();
        const { routeInfo, previousMarkers, createLocation, deleteLocation, closeModal, history } = this.props;
        const { route } = await this.props.updateRoute(this.state);

        // Rails sent back errors, which the form shows
        if (!route) return;

        await Promise.all([
            ...previousMarkers.map(marker => deleteLocation(marker.id)),
            ...routeInfo.coordinatesArray.map(({ sequence, lat, lng }) =>
                createLocation({ route_id: route.id, sequence, lat, lng })
            )
        ]);
        closeModal();
        history.push(`/routes/${route.id}`);
    }

    update(field) {
        return (event) => {
            this.setState({ [field]: event.target.value });
        };
    }

    renderErrors() {
        return (
            <div className="save-errors">
                {this.props.errors.map((error, i) => (
                    <ul key={`error-${i}`}>
                        <li>
                            {error}
                        </li>
                    </ul>
                ))}
            </div>
        );
    }

    render() {
        return (
            <div className='route-save-modal'>
                <section className='save-header'>
                    <h1>Save</h1>
                </section>
                <section className='save-main'>
                    <form onSubmit={this.handleSubmit}>
                        <p>
                            Enter a name and description for your route below. On the next page, you'll be able to see, edit, and share your route.
                        </p>
                        <div className='inline-row'>
                            <section className='route-save-label-parent'>

                                <label>Ride Type</label>
                                <select
                                    name="types"
                                    className='selectbox'
                                    value={this.state.route_type}
                                    onChange={this.update("route_type")}>

                                    <option value="road">Road</option>
                                    <option value="MTB">MTB</option>
                                    <option value="cyclocross">Cyclocross</option>
                                    <option value="trail">Trail</option>
                                </select>
                            </section>
                            <section className='route-save-label-parent'>
                                <label>Route Name (required)</label>
                                <input className='route-save-name' type="text" value={this.state.name} onChange={this.update('name')} />
                                {this.renderErrors()}
                            </section>
                        </div>
                        <section className='route-save-label-parent-description'>
                            <label>Description</label>
                            <textarea type="text" value={this.state.description} onChange={this.update('description')} />
                        </section>
                        <input className='modal-save-btn' type="submit" value='Save' />
                    </form>
                </section>
            </div>
        )
    }
}

export default withRouter(RouteUpdate);
