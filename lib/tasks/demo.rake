# Give the shared demo account a fresh start on every production deploy.
Rake::Task["db:prepare"].enhance do
  Rake::Task["db:seed"].invoke if Rails.env.production?
end
