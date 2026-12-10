---
layout: dataset
id: "cassava-leaf-disease"
name: "Cassava Leaf Disease"
tagline: "Farmer-captured cassava leaf disease images"
tasks: ["image-classification", "computer-vision"]
size: "21,367 images, 5 classes"
license: "Kaggle competition rules"
languages:
  - { name: "English (Metadata)" }
countries: ["UG"]
courses: ["03-neural-networks"]
difficulty: "intermediate"
source_url: "https://www.kaggle.com/competitions/cassava-leaf-disease-classification"
source_type: "kaggle"
description: |
  21,367 smartphone photos of cassava leaves from Ugandan farms, each labelled with one of four diseases or healthy (Kaggle 2020, Makerere AI Lab and NaCRRI).
paper_url: "https://arxiv.org/abs/1908.02900"
paper_note: "Earlier iCassava 2019 edition"
project_ideas:
  - { description: "Build a phone app that spots cassava diseases from a photo of a leaf, using a small image model that works offline.", path: "Classification" }
  - { description: "Build a tool that finds likely mislabelled leaf photos in the dataset, and show how cleaning them improves accuracy.", path: "Classification" }
limitations:
  - { problem: "Some labels are wrong.", fix: "Use label smoothing or drop images the model is very unsure about." }
  - { problem: "One disease (mosaic) dominates.", fix: "Use class weights and report recall for every class." }
  - { problem: "Photos are from Uganda only.", fix: "Test on photos from other regions before claiming it works elsewhere." }
io:
  - input: "Leaf image"
    input_example: "Photo of a cassava leaf with yellow mosaic patches"
    output: "Disease class"
    output_example: "Cassava Mosaic Disease"
data_card:
  input_vs_output: "Leaf image in; disease class out."
  classification_problem: "Five classes: Cassava Bacterial Blight, Cassava Brown Streak Disease, Cassava Green Mottle, Cassava Mosaic Disease and Healthy. Mosaic disease dominates."
  labeling: "Experts from NaCRRI working with the Makerere AI Lab. Label noise is known and documented."
  data_creation: "Photos taken by farmers in their own gardens, so lighting and backgrounds vary."
  web_collection_ethics: "Not web-scraped. Released under Kaggle competition rules."
  bias_and_representation: "Uganda only; heavy class imbalance; varieties and conditions elsewhere may differ."
  values_and_community_alignment: "Supports early disease detection for smallholder farmers. For your project: test on phones and in conditions farmers actually face."
featured: false
date_added: "2026-12-04"
---
