import React, { Component } from "react";
// import ActivitiesFooter from "../footer/recent_activities_footer";

export default class WorkoutEdit extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user_id: this.props.preworkout.user_id,
      distance: this.props.preworkout.distance,
      time: this.props.preworkout.time,
      elevation: this.props.preworkout.elevation,
      name: this.props.preworkout.name,
      activity_type: this.props.preworkout.activity_type,
      description: this.props.preworkout.description,
      date_created: this.props.preworkout.date_created,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
    this.handleSubmit = this.handleSubmit.bind(this);
    this.update = this.update.bind(this);
    this.updateDuration = this.updateDuration.bind(this);
    this.renderErrors = this.renderErrors.bind(this);
  }

  componentDidMount() {
    this.props.fetchWorkout(this.props.match.params.workoutId).then(() =>
      this.setState({
        id: this.props.preworkout.id,
        user_id: this.props.preworkout.user_id,
        distance: this.props.preworkout.distance,
        time: this.props.preworkout.time,
        elevation: this.props.preworkout.elevation,
        name: this.props.preworkout.name,
        date_created: this.props.preworkout.date_created,
        activity_type: this.props.preworkout.activity_type,
        description: this.props.preworkout.description,
        hours: Math.floor(this.props.preworkout.time / 3600),
        minutes: Math.floor((this.props.preworkout.time % 3600) / 60),
        seconds: Math.floor(this.props.preworkout.time % 60),
      })
    );
    this.props.fetchWorkouts();
  }

  handleSubmit(e) {
    e.preventDefault();
    if (this.state.name === "") {
      document.getElementById("name-err").innerHTML = "Name cant be blank";
    } else {
      this.props.updateWorkout(this.state).then((res) =>
        //   this.props.history.push(`/training/${res.payload.workouts.id}`)
        res.workout && this.props.history.push(`/training/${res.workout.id}`)
      );
    }
  }

  update(field) {
    return (e) => {
      e.preventDefault();
      this.setState({ [field]: e.target.value }, () => {
        let result =
          parseInt(this.state.hours * 3600 || 0) +
          parseInt(this.state.minutes * 60 || 0) +
          parseInt(this.state.seconds || 0);
        this.setState({ time: result });
      });
    };
  }

  updateDuration(hr, min, sec) {
    return hr + min + sec;
  }

  renderErrors() {
    return (
      <section className="workout-errors">
        {this.props.errors.map((error, i) => (
          <ul key={`error-${i}`}>
            <li>{error}</li>
          </ul>
        ))}
      </section>
    );
  }

  render() {
    // debugger;
    return (
      <div>
        <div className="new-workout">
          <form className="new-workout-form" onSubmit={this.handleSubmit}>
            <header>
              <h1>Edit Activity</h1>
            </header>
            <section className="form-sec">
              <div>
                <label>Distance</label>
                <input
                  className="distance-workout-form"
                  type="number"
                  min="0"
                  step="any"
                  value={this.state.distance}
                  onChange={this.update("distance")}
                />
              </div>
              <div>
                <label>Time</label>
                <section className="duration">
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={this.state.hours}
                    onChange={this.update("hours")}
                  />
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={this.state.minutes}
                    onChange={this.update("minutes")}
                  />
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={this.state.seconds}
                    onChange={this.update("seconds")}
                  />
                </section>
              </div>
              <div>
                <label>Elevation</label>
                <input
                  className="elevation-workout-form"
                  type="number"
                  min="0"
                  value={this.state.elevation}
                  onChange={this.update("elevation")}
                />
              </div>
            </section>
            <hr />
            <section className="form-sec">
              <div>
                <label>Sport</label>
                <select
                  className="sport-workout-form"
                  value={this.state.activity_type}
                  onChange={this.update("activity_type")}
                >
                  <option value="run">Run</option>
                  <option value="ride">Ride</option>
                  <option value="hike">Hike</option>
                  <option value="walk">Walk</option>
                </select>
                <label>Date</label>
                <input
                  type="date"
                  className="date-workout-form"
                  value={this.state.date_created}
                  onChange={this.update("date_created")}
                />
              </div>
              {/* <div>
                <label>Date & Time</label>
                <input className='date-workout-form' type="text" />
              </div> */}
            </section>
            <section className="form-sec">
              <div>
                <label>Title</label>
                <input
                  className="title-workout-form"
                  type="text"
                  value={this.state.name}
                  onChange={this.update("name")}
                />
                <label id="name-err"></label>
                {this.renderErrors()}
              </div>
            </section>
            <hr />
            <section className="form-sec">
              <div>
                <label>Description</label>
                <textarea
                  className="description-workout-form"
                  value={this.state.description}
                  onChange={this.update("description")}
                ></textarea>
              </div>
            </section>
            <hr />
            <section className="form-sec">
              <div>
                <button className="workout-btn-save">Save</button>
              </div>
            </section>
          </form>
        </div>
        {/* <ActivitiesFooter workouts={this.props.recentWorkouts} /> */}
      </div>
    );
  }
}
