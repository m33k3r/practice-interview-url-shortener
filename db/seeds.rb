if Rails.env.development? && Link.none?
  Link.create!(code: "docs", destination: "https://guides.rubyonrails.org/", visits: 12, enabled: true)
  Link.create!(code: "ui", destination: "https://react.dev/", visits: 5, enabled: true)
  Link.create!(code: "types", destination: "https://www.typescriptlang.org/", visits: 2, enabled: false)
end
