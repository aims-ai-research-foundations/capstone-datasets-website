#!/usr/bin/env ruby
# Checks that the dataset catalog is consistent. Run with: make check
#
# Errors fail the run (broken structure that would break the site).
# Warnings are printed but do not fail (data quality hints).

require "date"
require "yaml"

ROOT      = File.expand_path("..", __dir__)
DIFFS     = %w[beginner intermediate advanced].freeze
REQUIRED  = %w[id name tagline tasks size license languages countries courses difficulty source_url].freeze

errors   = []
warnings = []

def load_front_matter(path)
  text = File.read(path)
  match = text.match(/\A---\s*\n(.*?)\n---\s*\n/m) or return nil
  YAML.safe_load(match[1], permitted_classes: [Date, Time])
end

catalog   = YAML.safe_load_file(File.join(ROOT, "_data/datasets.yml"), permitted_classes: [Date, Time])
courses   = YAML.safe_load_file(File.join(ROOT, "_data/courses.yml")).map { |c| c["id"] }
template  = YAML.safe_load_file(File.join(ROOT, "_data/data_card_template.yml")).map { |s| s["key"] }
flag_html = File.read(File.join(ROOT, "_includes/country-flag.html"))
flag_codes = flag_html.scan(/when "([^"]+)"/).flatten

# --- Step 1: catalog entries are well formed and ids are unique
ids = catalog.map { |d| d["id"] }
(ids.select { |i| ids.count(i) > 1 }.uniq).each { |i| errors << "datasets.yml: duplicate id '#{i}'" }

catalog.each do |d|
  id = d["id"] || "(missing id)"
  REQUIRED.each { |k| errors << "datasets.yml #{id}: missing '#{k}'" if d[k].nil? || d[k] == "" }
  errors << "datasets.yml #{id}: bad difficulty '#{d['difficulty']}'" unless DIFFS.include?(d["difficulty"])
  Array(d["courses"]).each { |c| errors << "datasets.yml #{id}: unknown course '#{c}'" unless courses.include?(c) }
  warnings << "datasets.yml #{id}: source_url should start with https://" unless d["source_url"].to_s.start_with?("https://")
  Array(d["countries"]).each { |c| warnings << "datasets.yml #{id}: no flag badge for country '#{c}'" unless flag_codes.include?(c) }
  if d["language_count"] && d["language_count"] < Array(d["languages"]).size
    errors << "datasets.yml #{id}: language_count is smaller than the languages list"
  end
end

# --- Step 2: every detail page has a catalog entry and the reverse
pages = Dir[File.join(ROOT, "_datasets/*.md")]
page_ids = pages.map { |p| File.basename(p, ".md") }

(ids - page_ids).each { |i| errors << "datasets.yml '#{i}' has no _datasets/#{i}.md page" }
(page_ids - ids).each { |i| errors << "_datasets/#{i}.md has no entry in datasets.yml" }

# --- Step 3: detail pages agree with the catalog and use valid optional sections
pages.each do |path|
  name = File.basename(path)
  fm = load_front_matter(path)
  if fm.nil?
    errors << "#{name}: missing front matter"
    next
  end

  errors << "#{name}: id '#{fm['id']}' does not match filename" unless fm["id"] == File.basename(path, ".md")

  entry = catalog.find { |d| d["id"] == fm["id"] }
  if entry
    %w[name license size difficulty source_url].each do |k|
      warnings << "#{name}: '#{k}' differs from datasets.yml" unless fm[k] == entry[k]
    end
  end

  Array(fm["project_ideas"]).each do |i|
    errors << "#{name}: project_ideas entries need 'description'" if i["description"].to_s.empty?
  end
  Array(fm["notes"]).each do |n|
    errors << "#{name}: notes entries must be non-empty text" unless n.is_a?(String) && !n.strip.empty?
  end
  Array(fm["limitations"]).each do |l|
    errors << "#{name}: limitations entries need 'problem' and 'fix'" if l["problem"].to_s.empty? || l["fix"].to_s.empty?
  end
  if fm["data_card"]
    (fm["data_card"].keys - template).each { |k| errors << "#{name}: unknown data_card key '#{k}'" }
    (template - fm["data_card"].keys).each { |k| warnings << "#{name}: data_card is missing '#{k}'" }
  end
end

puts "Checked #{ids.size} catalog entries and #{pages.size} detail pages."
warnings.each { |w| puts "warning: #{w}" }
errors.each   { |e| puts "error:   #{e}" }
if errors.empty?
  puts "OK"
else
  puts "#{errors.size} error(s)"
  exit 1
end
