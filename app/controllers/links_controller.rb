class LinksController < ApplicationController
  def index
    render json: Link.order(:id)
  end

  def toggle
    link = Link.find(params[:id])
    link.update!(enabled: !link.enabled?)
    render json: link
  end
  def visit
    link = Link.find_by(code: params[:code])
    return render json: { error: "No link" }, status: 404 unless link
    return render json: { error: "Paused" }, status: 410 unless link.enabled?

    link.increment!(:visits)
    redirect_to link.destination, allow_other_host: true
  end

  def preview
    link = Link.find_by(code: params[:code])
    return render json: { error: "Unavailable" }, status: 400 unless link
    return render json: { error: "Paused" }, status: 410 unless link.enabled?

    link.increment!(:visits)
    render json: { destination: link.destination }
  end
end
