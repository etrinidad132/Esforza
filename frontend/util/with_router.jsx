import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

// Gives class components the router props they used in React Router 5.
export const withRouter = (Component) => {
  const WithRouter = (props) => {
    const navigate = useNavigate();
    const location = useLocation();
    const params = useParams();
    return (
      <Component
        {...props}
        location={location}
        match={{ params }}
        history={{ push: navigate }}
      />
    );
  };
  return WithRouter;
};
