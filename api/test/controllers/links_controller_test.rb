require "test_helper"

class LinksControllerTest < ActionDispatch::IntegrationTest
  test "creates link and returns short url" do
    assert_difference("Link.count", 1) do
      post "/links", params: { link: { original_url: "https://example.com" } }, as: :json
    end

    assert_response :created
    body = JSON.parse(response.body)

    assert body["slug"].start_with?("http://localhost:3003/")
    assert_equal "https://example.com", Link.last.original_url
  end

  test "returns unprocessable entity for invalid original_url" do
    post "/links", params: { link: { original_url: "not-a-valid-url" } }, as: :json

    assert_response :unprocessable_entity
    body = JSON.parse(response.body)

    puts body.inspect
    assert_equal "Failed to create link", body["error"]
  end

  test "shows original url when slug exists" do
    link = Link.create!(original_url: "https://rubyonrails.org")

    get "/#{link.slug}", as: :json

    assert_response :ok
    body = JSON.parse(response.body)

    assert_equal "https://rubyonrails.org", body["original_url"]
  end

  test "returns not found when slug does not exist" do
    get "/does-not-exist", as: :json

    assert_response :not_found
    body = JSON.parse(response.body)

    assert_equal "Link not found", body["error"]
  end
end
