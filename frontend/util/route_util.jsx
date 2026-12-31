import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { withRouter } from "./with_router";

const useLoggedIn = () => useSelector((state) => Boolean(state.session.id));

export const AuthRoute = withRouter(({ component: Component, ...props }) =>
  useLoggedIn() ? <Navigate to="/dashboard" replace /> : <Component {...props} />
);

export const ProtectedRoute = withRouter(({ component: Component, ...props }) =>
  useLoggedIn() ? <Component {...props} /> : <Navigate to="/signup" replace />
);
