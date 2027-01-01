require "test_helper"

class SeedsTest < ActiveSupport::TestCase
  test "seeding again resets the demo account and nobody else" do
    others = User.where.not(username: "demo").count
    2.times { capture_io { load Rails.root.join("db/seeds.rb") } }

    demo = User.find_by!(username: "demo")
    assert_equal [5, 4], [demo.routes.count, demo.workouts.count]
    assert_equal others, User.where.not(username: "demo").count
    assert Route.exists?(name: "stranger route")
  end
end
