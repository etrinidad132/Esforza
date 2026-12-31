require "test_helper"

class Api::UsersControllerTest < ActionDispatch::IntegrationTest
  test "signs up, logs out and logs back in" do
    post api_users_path, params: { user: { username: "rider", password: "password" } }, as: :json
    assert_response :success
    delete api_session_path
    assert_response :success
    log_in User.find_by!(username: "rider")
  end

  test "rejects a wrong password" do
    post api_session_path, params: { user: { username: "owner", password: "nope" } }, as: :json
    assert_response :unauthorized
    assert_equal ["Incorrect Username or Password!"], json
  end
end
