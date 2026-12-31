import React, { Component } from "react";
import { Link } from "react-router-dom";
import { formatDate, formatTime } from "../../util/format";

export default class WorkoutIndexItem extends Component {
  constructor(props) {
    super(props);
    this.handleDelete = this.handleDelete.bind(this);
  }


  handleDelete() {
    this.props.deleteWorkout(this.props.workout.id);
  }


  render() {
    const {
      id,
      activity_type,
      name,
      time,
      distance,
      elevation,
      date_created,
    } = this.props.workout;
    return (
      <tr
        className={
          this.props.i % 2 === 0
            ? "index-workout-item"
            : "index-workout-item white"
        }
      >
        <td className="table-type">{activity_type}</td>
        <td className="table-date">{formatDate(date_created, { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" })}</td>
        <td className="table-string">
          <Link to={`/training/${id}`}>{name}</Link>
        </td>
        <td className="table-number">
          <h3>{formatTime(time)}</h3>
        </td>
        <td className="table-number">
          <h3>{distance} mile</h3>
        </td>
        <td className="table-number">
          <h3>{elevation} ft</h3>
        </td>
        <td className="table-button">
          <Link to={`/training/edit/${id}`}>Edit</Link>
          <a onClick={this.handleDelete}>Delete</a>
        </td>
      </tr>
    );
  }
}
