# Build the React bundle and stylesheets before Rails digests them for production.
namespace :frontend do
  desc "Install npm packages and build the frontend"
  task :build do
    sh "npm ci --include=dev"
    sh "npm run build"
  end
end

Rake::Task["assets:precompile"].enhance(["frontend:build"])
