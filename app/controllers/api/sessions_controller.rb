class Api::SessionsController < Api::BaseController
  skip_before_action :require_logged_in, only: :create

  rate_limit to: 20, within: 1.minute, only: :create,
    with: -> { render json: ["Too many attempts. Try again in a minute."], status: :too_many_requests }

  def create
    credentials = params.expect(user: [:username, :password])
    @user = User.find_by_credentials(credentials[:username], credentials[:password])

    if @user
      login(@user)
      render "api/users/show"
    else
      render json: ["Incorrect Username or Password!"], status: :unauthorized
    end
  end

  def destroy
    logout
    render json: {}
  end
end
