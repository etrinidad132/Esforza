class Api::WorkoutsController < Api::BaseController
  before_action :set_workout, only: [:show, :update, :destroy]

  def index
    @workouts = current_user.workouts
  end

  def show
  end

  def create
    @workout = current_user.workouts.new(workout_params)

    if @workout.save
      render "api/workouts/show"
    else
      render json: @workout.errors.full_messages, status: :unprocessable_content
    end
  end

  def update
    if @workout.update(workout_params)
      render "api/workouts/show"
    else
      render json: @workout.errors.full_messages, status: :unprocessable_content
    end
  end

  def destroy
    @workout.destroy!
    render "api/workouts/show"
  end

  private

  # Looking records up through the user keeps other people's data out of reach.
  def set_workout
    @workout = current_user.workouts.find(params[:id])
  end

  def workout_params
    params.expect(workout: [:name, :description, :distance, :time, :elevation, :activity_type, :date_created])
  end
end
