class Api::LocationsController < Api::BaseController
  before_action :set_location, only: [:show, :update, :destroy]

  def index
    @locations = user_locations
  end

  def show
  end

  def create
    @location = current_user.routes.find(location_params[:route_id]).locations.new(location_params)

    if @location.save
      render "api/locations/show"
    else
      render json: @location.errors.full_messages, status: :unprocessable_content
    end
  end

  def update
    if @location.update(location_params.except(:route_id))
      render "api/locations/show"
    else
      render json: @location.errors.full_messages, status: :unprocessable_content
    end
  end

  def destroy
    @location.destroy!
    render "api/locations/show"
  end

  private

  # Looking records up through the user keeps other people's data out of reach.
  def user_locations
    Location.where(route: current_user.routes)
  end

  def set_location
    @location = user_locations.find(params[:id])
  end

  def location_params
    params.expect(location: [:route_id, :sequence, :lat, :lng])
  end
end
