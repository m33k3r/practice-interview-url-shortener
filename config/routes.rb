Rails.application.routes.draw do
  scope :api do
    resources :links, only: [:index] do
      patch :toggle, on: :member
    end
    get "go/:code", to: "links#visit"
    get "preview/:code", to: "links#preview"
  end
end
