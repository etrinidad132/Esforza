# **ESFORZA**


ESFORZA is an application that is specialized for tracking outdoor activities such as cycling and running. It is based on the app [Strava](https://www.strava.com/). Due to the ten day time constraint, it was not viable to clone every feature from [Strava](https://www.strava.com/). I focused on a few cornerstone features. It has the functionality to create routes by placing markers on a map, give the user the best route between the points, and give the user useful information. Information such as estimated time, distance, and elevation. I will come back to this project in order to add even more features.

## Technologies
------------------------------------------------------------
ESFORZA leverages the awesome Ruby on Rails backend framework using PostgreSQL as the database. Also uses the JavaScript React-Redux in order to interface with the frontend.

This project also used the Google Maps JavaScript API. As well as other sub-API that enhance the functionality of the Maps API. Those were the Routes API, Maps Elevation API, Static Maps API, and a couple others.

## Features
------------------------------------------------------------
- User authentication
    - Using BCrypt
    - ![Session](https://i.imgur.com/n1CRQ6W.png)


- Dashboard Activity Feed
    - ![Activities](https://i.imgur.com/YE9gxmb.png)
    - Users can click on items in the activity and view their stats

    - An accumulation of all the stats of the user's activities 

- Create, Update, Delete Route
    - Users can create routes

    - Renders an interactive Google map where users can place markers and render the best route between points

    - ![Builder](https://i.imgur.com/7Ir3vN8.png)

    - Estimates that average time it will take to complete the route

    - Estimates the average elevation that will be climbed during the route

    - Measures an approximate distance that will be traveled along the route

    - Each route has a page where users can see more information about each route

    - ![Show](https://i.imgur.com/tLzfZWE.png)

    - Saves the route and displays on the My Routes section of the page, as well as the main dashboard

    - ![Routes](https://i.imgur.com/UnQXf0f.png)


    - Users can edit their own routes, as well as delete them

## Calculating Total Distance
------------------------------------------------------------

- A challenge I faced when I first built this was working out how far a route travels, since the total wasn't available directly. I found that the directions were split into legs, each with its own distance, so I looped over them and added them up. Then I used a custom time function to estimate how long the route would take.

- In the 2026 update I moved from Google's older Directions service to the Routes library, which returns the total distance itself. It doesn't draw anything, so `frontend/util/maps.js` now draws the line and builds the thumbnail. Elevation gain is measured at 100 points along the route.

## Run it locally

You need Ruby 3.3.6, Node 20 or newer, and PostgreSQL.

```
bundle install
npm install
npm run build
bin/rails db:setup
GOOGLE_MAPS_KEY=your-key bin/rails server
```

The app also runs without a key, but the maps stay blank. Run the tests with `bin/rails test`.

## Deploy

Set `DATABASE_URL`, `SECRET_KEY_BASE` and `GOOGLE_MAPS_KEY` as environment variables on the host. `bin/rails assets:precompile` also builds the React bundle, and `bin/rails db:prepare` sets up the database and resets the shared demo account. Other accounts are left alone.
