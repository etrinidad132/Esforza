require "test_helper"

class UserTest < ActiveSupport::TestCase
  test "needs a unique username and a password of six characters" do
    assert_not User.new(username: "owner", password: "password").valid?
    assert_not User.new(username: "new", password: "short").valid?
    assert User.new(username: "new", password: "password").valid?
  end
end
