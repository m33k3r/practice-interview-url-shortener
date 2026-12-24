require_relative "../rails_helper"

RSpec.describe "Short links", type: :request do
  let!(:record) { Link.create!(code: "docs", destination: "https://guides.rubyonrails.org/", visits: 12, enabled: true) }


  it "lists the saved link" do
    get "/api/links"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "redirects a live code" do
    get "/api/go/docs"
    expect(response).to redirect_to(record.destination)
  end
end
