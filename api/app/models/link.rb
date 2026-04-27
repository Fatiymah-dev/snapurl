class Link < ApplicationRecord
  validates :original_url, presence: true, format: { with: URI.regexp }
  validates :slug, presence: true, uniqueness: true #, #length: { minimum: 3, maximum: 255 }

  before_validation :generate_slug, on: :create

  private
  def generate_slug
    self.slug = SecureRandom.hex(6)
  end

end
