---
layout: dataset
id: "masakhapos"
name: "MasakhaPOS"
tagline: "Part-of-speech tagging for 20 African languages"
tasks: ["pos-tagging", "sequence-labeling"]
size: "~1.5K-1.8K sentences per language"
license: "CC BY-NC 4.0"
languages:
  - { name: "Bambara" }
  - { name: "Ghomala" }
  - { name: "Ewe" }
  - { name: "Fon" }
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Kinyarwanda" }
  - { name: "Luganda" }
  - { name: "Luo" }
  - { name: "Mossi" }
  - { name: "Chichewa" }
  - { name: "Nigerian Pidgin" }
  - { name: "chiShona" }
  - { name: "Kiswahili" }
  - { name: "Setswana" }
  - { name: "Twi" }
  - { name: "Wolof" }
  - { name: "isiXhosa" }
  - { name: "Yoruba" }
  - { name: "isiZulu" }
countries: ["PAN-AF"]
courses: ["02-represent-data"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/masakhane/masakhapos"
source_type: "huggingface"
description: |
  Part-of-speech tagging dataset for 20 African languages, built by the Masakhane community (ACL 2023).
paper_url: "https://arxiv.org/abs/2305.13989"
project_ideas:
  - { description: "Build a grammar tagger that labels nouns, verbs and other word types in Yoruba, then test whether it also works for Igbo and Nigerian Pidgin.", path: "Classification" }
  - { description: "Build a grammar-learning app that highlights nouns and verbs in Hausa sentences for language learners.", path: "Classification" }
limitations:
  - { problem: "Small per language (about 1,500 sentences).", fix: "Train on a related language first, then fine-tune (cross-lingual transfer)." }
  - { problem: "News only.", fix: "Test on other kinds of text." }
  - { problem: "Non-commercial licence.", fix: "Use for research and teaching only." }
io:
  - input: "Tokenised sentence"
    input_example: "A Yoruba sentence split into words"
    output: "One part-of-speech tag per word"
    output_example: "NOUN VERB NOUN ..."
data_card:
  input_vs_output: "Tokenised sentence in; one part-of-speech tag per token out."
  classification_problem: "Token classification into the 17 Universal Dependencies (UPOS) tags, chosen so results compare across languages."
  labeling: "Native-speaker annotators from the Masakhane community following UD guidelines; the paper describes annotation challenges and quality checks."
  data_creation: "News sentences, largely from the sources used for MasakhaNER."
  web_collection_ethics: "News text collected from online outlets. Released for non-commercial use."
  bias_and_representation: "News only; 20 languages, so many African languages and dialects are missing."
  values_and_community_alignment: "Community-built by native speakers through Masakhane. For your project: credit annotators and share models back with the community."
notes:
  - "Non-commercial use only."
featured: false
date_added: "2026-12-04"
---
