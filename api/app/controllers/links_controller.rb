class LinksController < ApplicationController
    def show
        link = Link.find_by(slug: params[:slug])
        if link.present?
            render json: { original_url: link.original_url }, status: :ok
        else
            render json: { error: "Link not found" }, status: :not_found
        end
    end

    def create
        link = Link.find_or_create_by(link_params)
        if link.persisted?
            render json: { slug: "http://localhost:3003/#{link.slug}" }, status: :created
        else
            render json: { error: "Failed to create link" }, status: :unprocessable_entity
        end
    end

    private
    def link_params
        params.require(:link).permit(:original_url)
    end
end
