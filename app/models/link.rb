class Link < ApplicationRecord
  validates :code, uniqueness: true, format: { with: /\A[a-z]+\z/ }
  validates :destination, inclusion: { in: %w[https://react.dev/ https://guides.rubyonrails.org/ https://www.typescriptlang.org/] }
end
