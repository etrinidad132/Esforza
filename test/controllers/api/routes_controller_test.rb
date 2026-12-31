require "test_helper"

class Api::RoutesControllerTest < ActionDispatch::IntegrationTest
  setup { log_in users(:owner) }

  test "creates a route for the logged in user" do
    attributes = routes(:owner).slice(:distance, :time, :elevation, :activity_type, :route_type, :thumbnail)
    post api_routes_path, params: { route: attributes.merge(name: "Hudson Greenway", user_id: users(:stranger).id) }, as: :json

    assert_response :success
    assert_equal users(:owner).id, Route.find(json["id"]).user_id
  end

  test "explains what is missing" do
    post api_routes_path, params: { route: { name: "" } }, as: :json
    assert_response :unprocessable_content
    assert_includes json, "Name can't be blank"
  end
end
