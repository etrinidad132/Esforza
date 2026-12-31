import React from "react";
import { Link } from "react-router-dom";
import { formatDate, formatTime } from "../../util/format";

class ActivityDisplayItem extends React.Component {
  constructor(props) {
    super(props);
    this.userFlair = this.userFlair.bind(this);
  }



  userFlair() {
    return (
      <section className="avatar-image-mini">
        <h1 className="blank-pic">
          {this.props.user.username[0].toUpperCase()}
        </h1>
        {/* <h1>{this.props.user.username}</h1> */}
      </section>
    );
  }

  render() {
    // const { distance, elevation, time, description, name, id, created_at } = this.props.activity;
    // const { user } = this.props;

    return (
      <div className="activity-feed-item">
        <div className="activity-info">
          {this.userFlair()}
          <section>
            <header className="activity-feed-item-header">
              <h2>
                {/* username will link to user show/profile page in the future */}
                {this.props.user.username}
              </h2>
              <label>
                {formatDate(this.props.activity.updated_at, { dateStyle: "long" })}
              </label>
            </header>
            <div className="activity-feed-item-name">
              <Link
                className="route-link"
                to={`/${this.props.type}/${this.props.activity.id}`}
              >
                {this.props.activity.name}
              </Link>
            </div>
            <div className="activity-feed-item-desc">
              <p>{this.props.activity.description}</p>
            </div>
            <div className="activity-feed-item-stats">
              <section>
                <label>Distance</label>
                <h3>{this.props.activity.distance} mi</h3>
              </section>
              <section>
                <label>Elevation</label>
                <h3>{this.props.activity.elevation} ft</h3>
              </section>
              <section>
                <label>Time</label>
                <h3>{formatTime(this.props.activity.time)}</h3>
              </section>
            </div>
          </section>
        </div>
      </div>
    );
  }
}

export default ActivityDisplayItem;
