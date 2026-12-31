# Every API action needs a logged in user unless a controller opts out.
class Api::BaseController < ApplicationController
  before_action :require_logged_in

  rescue_from ActiveRecord::RecordNotFound do
    render json: ["Not found"], status: :not_found
  end

  private

  def require_logged_in
    render json: ["Please log in"], status: :unauthorized unless logged_in?
  end
end
