class Api::RoutesController < Api::BaseController
  before_action :set_route, only: [:show, :update, :destroy]

  def index
    @routes = current_user.routes
  end

  def show
  end

  def create
    @route = current_user.routes.new(route_params)

    if @route.save
      render "api/routes/show"
    else
      render json: @route.errors.full_messages, status: :unprocessable_content
    end
  end

  def update
    if @route.update(route_params)
      render "api/routes/show"
    else
      render json: @route.errors.full_messages, status: :unprocessable_content
    end
  end

  def destroy
    @route.destroy!
    render "api/routes/show"
  end

  private

  # Looking records up through the user keeps other people's data out of reach.
  def set_route
    @route = current_user.routes.find(params[:id])
  end

  def route_params
    params.expect(route: [:name, :description, :distance, :time, :elevation, :activity_type, :route_type, :thumbnail])
  end
end
