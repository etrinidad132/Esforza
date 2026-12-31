class Api::UsersController < Api::BaseController
  skip_before_action :require_logged_in, only: :create
  before_action :require_self, only: [:show, :update]

  def show
    @user = current_user
  end

  def create
    @user = User.new(params.expect(user: [:username, :password]))

    if @user.save
      login(@user)
      render "api/users/show"
    else
      render json: @user.errors.full_messages, status: :unprocessable_content
    end
  end

  def update
    @user = current_user

    if @user.update(params.expect(user: [:fname, :lname, :birthday, :gender, :location]))
      render "api/users/show"
    else
      render json: @user.errors.full_messages, status: :unprocessable_content
    end
  end

  private

  def require_self
    render json: ["Not found"], status: :not_found unless params[:id].to_i == current_user.id
  end
end
