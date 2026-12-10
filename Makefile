.PHONY: help install serve build check clean

help: ## Show available commands
	@grep -E '^[a-z]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-10s %s\n", $$1, $$2}'

install: ## Install Ruby gems (first time only)
	bundle install

serve: ## Run the site locally at http://localhost:4000
	bundle exec jekyll serve --livereload

build: ## Build the static site into _site/
	bundle exec jekyll build

check: ## Validate the dataset catalog and build (same as CI)
	ruby scripts/validate_datasets.rb
	bundle exec jekyll build

clean: ## Remove build output
	rm -rf _site .jekyll-cache
