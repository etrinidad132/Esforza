import React, { Component } from "react";
import { formatDate, formatTime } from "../../util/format";

export default class WorkoutShow extends Component {
  constructor(props) {
    super(props);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
    // this.likeCounter = this.likeCounter.bind(this);
    // this.handleButtonCreate = this.handleButtonCreate.bind(this);
    // this.handleButtonDelete = this.handleButtonDelete.bind(this);
  }

  componentDidMount() {
    this.props.fetchWorkouts();
  }

//   handleButtonCreate() {
//     let { createLike, currentUser, workout } = this.props;
//     createLike({
//       user_id: currentUser.id,
//       workout_id: workout.id,
//     });
//   }
//   handleButtonDelete(likeId) {
//     return () => this.props.deleteLike(likeId);
//   }

//   likeCounter() {
//     let { likes, currentUser, workout } = this.props;
//     let likeObj = { likes: 0, liked: false };
//     likes.forEach((like) => {
//       if (like.workoutId === workout.id) {
//         let liked = like.userId === currentUser.id ? true : false;
//         likeObj.likes++;
//         if (liked) {
//           likeObj.liked = true;
//           likeObj.likeId = like.id;
//         }
//       }
//     });
//     return likeObj;
//   }



  handleDelete() {
    this.props
      .deleteWorkout(this.props.match.params.workoutId)
      .then(() => this.props.history.push(`/training`));
  }

  handleEdit() {
    this.props.history.push(
      `/training/edit/${this.props.match.params.workoutId}`
    );
  }

  profilePic() {
    const { user } = this.props;

    return user.photoUrl ? (
      <img className="avatar-image-workout" src={user.photoUrl} />
    ) : (
      <section className="avatar-image-workout blank">
        <h1 className="blank-pic">{user.username[0].toUpperCase()}</h1>
      </section>
    );
  }

  render() {
    const { workout, user, recentWorkouts, id, likes, loading } = this.props;
    // const likeObj = this.likeCounter();

    if (loading)
      return (
        <div className="show-workout-container">
          <div className="show-workout-main">
            {/* <LoadingIcon /> */}
          </div>
          {/* <RecentActivities workouts={recentWorkouts} /> */}
        </div>
      );

    // const button = likeObj.liked ? (
    //   <div
    //     className="like-button"
    //     onClick={this.handleButtonDelete(likeObj.likeId)}
    //   >
    //     <i className="fas fa-thumbs-up"></i>
    //     {likeObj.likes}
    //   </div>
    // ) : (
    //   <div className="like-button" onClick={this.handleButtonCreate}>
    //     <i className="far fa-thumbs-up"></i>
    //     {likeObj.likes}
    //   </div>
    // );
    const icons =
      id === workout.user_id ? (
        <div className="icons">
          <span onClick={this.handleEdit} className="show-workout-btn-edit">
            <i className="far fa-edit"></i>
          </span>
          <span onClick={this.handleDelete}>
            <i className="far fa-trash-alt"></i>
          </span>
        </div>
      ) : null;
    const display =
      this.props.workout.id === 0 ? null : (
        <div className="show-workout-main">
          {icons}
          <div className="show-workout-display">
            <header>
              <h1>
                {user.username}{" "}
                - {workout.activity_type}
              </h1>{" "}
              {/* {button} */}
            </header>
            <div className="show-workout-info">
              <section className="show-workout-left">
                {this.profilePic()}
                <section className="show-text">
                  <label className="show-workout-date">
                    {formatDate(workout.date_created, { dateStyle: "full" })}
                  </label>
                  <h2>{workout.name}</h2>
                  <p className="workout-desc">{workout.description}</p>
                </section>
              </section>
              <section className="show-workout-right">
                <section>
                  <div>
                    <h3>{workout.distance} mi</h3>
                    <label>Distance</label>
                  </div>
                  <div>
                    <h3>{formatTime(workout.time)}</h3>
                    <label>Duration</label>
                  </div>
                  <div>
                    <h3>{workout.elevation} ft</h3>
                    <label>Elevation</label>
                  </div>
                </section>
              </section>
            </div>
          </div>
        </div>
      );
    return (
      <div className="show-workout-container">
        {display}
        {/* <RecentActivities workouts={recentWorkouts} /> */}
      </div>
    );
  }
}
