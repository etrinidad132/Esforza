require "test_helper"

# Every user should reach their own data and nobody else's.
class Api::AccessTest < ActionDispatch::IntegrationTest
  RESOURCES = %w[routes workouts locations]

  test "visitors are turned away" do
    RESOURCES.each do |name|
      get "/api/#{name}"
      assert_response :unauthorized
    end
    patch api_user_path(users(:owner)), params: { user: { fname: "Mallory" } }, as: :json
    assert_response :unauthorized
  end

  test "lists hold only your own records" do
    log_in users(:owner)
    RESOURCES.each do |name|
      get "/api/#{name}"
      assert_equal [send(name, :owner).id.to_s], json.keys
    end
  end

  test "other people's records can't be read, changed or deleted" do
    log_in users(:owner)
    RESOURCES.each do |name|
      path = "/api/#{name}/#{send(name, :stranger).id}"
      get path
      assert_response :not_found
      patch path, params: { name.singularize => { name: "taken", lat: 1 } }, as: :json
      assert_response :not_found
      delete path
      assert_response :not_found
    end
  end

  test "a point can't be added to someone else's route" do
    log_in users(:owner)
    post api_locations_path, params: { location: { route_id: routes(:stranger).id, sequence: 1, lat: 1, lng: 1 } }, as: :json
    assert_response :not_found
  end

  test "you can't change another user or your own password through the profile" do
    log_in users(:owner)
    patch api_user_path(users(:stranger)), params: { user: { fname: "Mallory" } }, as: :json
    assert_response :not_found

    patch api_user_path(users(:owner)), params: { user: { fname: "Ed", password: "changed1" } }, as: :json
    assert_response :success
    assert_equal "Ed", users(:owner).reload.fname
    assert users(:owner).is_password?("password")
  end
end
