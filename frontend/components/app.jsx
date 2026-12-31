import React from "react";
import { Route, Routes } from "react-router-dom";
import Splash from "./splash/splash";
import NavBarContainer from "./navbar/navbar_container";
import DashboardContainer from "./dashboard/dashboard_container"
import LoginFormContainer from "./session/login_form_container";
import SignupFormContainer from "./session/signup_form_container";
import SignupModalContainer from "./session/sign_up_modal_container";
import RouteIndexContainer from "./routes/route_index_container";
import RouteNewContainer from "./routes/route_new_container";
import RouteEditContainer from "./routes/route_edit_container";
import RouteShowContainer from "./routes/route_show_container"
import WorkoutNewContainer from "./workout/workout_new_container";
import WorkoutShowContainer from "./workout/workout_show_container";
import WorkoutEditContainer from "./workout/workout_edit_container";
import WorkoutIndexContainer from "./workout/workout_index_container";
import { AuthRoute, ProtectedRoute } from "../util/route_util";

const App = () => {
    return (
        <>
            <NavBarContainer />
            <Routes>
                <Route path="/" element={<AuthRoute component={Splash} />} />
                <Route path="/dashboard" element={<ProtectedRoute component={DashboardContainer} />} />
                <Route path="/routes" element={<ProtectedRoute component={RouteIndexContainer} />} />
                <Route path="/routes/new" element={<ProtectedRoute component={RouteNewContainer} />} />
                <Route path="/routes/edit/:routeId" element={<ProtectedRoute component={RouteEditContainer} />} />
                <Route path="/routes/:routeId" element={<ProtectedRoute component={RouteShowContainer} />} />
                <Route path="/training" element={<ProtectedRoute component={WorkoutIndexContainer} />} />
                <Route path="/training/new" element={<ProtectedRoute component={WorkoutNewContainer} />} />
                <Route path="/training/edit/:workoutId" element={<ProtectedRoute component={WorkoutEditContainer} />} />
                <Route path="/training/:workoutId" element={<ProtectedRoute component={WorkoutShowContainer} />} />
                <Route path="/login" element={<AuthRoute component={LoginFormContainer} />} />
                <Route path="/signup" element={<AuthRoute component={SignupFormContainer} />} />
                <Route path="*" element={<ProtectedRoute component={DashboardContainer} />} />
            </Routes>
            <SignupModalContainer />
        </>
    );
}

export default App;