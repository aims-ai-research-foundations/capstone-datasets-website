---
layout: dataset
id: "menyo-20k"
name: "MENYO-20k"
tagline: "Multi-domain Yoruba-English machine translation"
tasks: ["machine-translation", "domain-adaptation"]
size: "20,100 sentence pairs"
license: "CC BY-NC 4.0"
languages:
  - { name: "Yoruba" }
  - { name: "English" }
countries: ["NG"]
courses: ["05-finetune"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/UdS-LSV/menyo20k_mt"
source_type: "huggingface"
description: |
  Multi-domain Yoruba-English parallel corpus of 20,100 sentence pairs with full Yoruba diacritics (NAACL 2021).
paper_url: "https://arxiv.org/abs/2103.08647"
project_ideas:
  - { description: "Build a Yoruba-English translator that keeps tone marks correct, by fine-tuning a small translation model.", path: "" }
  - { description: "Build a tool that restores missing tone marks in Yoruba text typed on phones, using the fully marked Yoruba side of the corpus.", path: "" }
limitations:
  - { problem: "Non-commercial licence.", fix: "Use for research and teaching only." }
  - { problem: "Standard written Yoruba only.", fix: "Also test on informal text typed without tone marks." }
  - { problem: "20,000 pairs is small for training from scratch.", fix: "Fine-tune an existing translation model such as NLLB." }
io:
  - input: "Sentence in one language"
    input_example: "A Yoruba sentence from a news story"
    output: "Its translation"
    output_example: "The same sentence in English"
data_card:
  input_vs_output: "A sentence in one language in; its translation out."
  classification_problem: "None."
  labeling: "Human translations by professional translators."
  data_creation: "Source texts from several domains (news, TED talks, movie and radio transcripts, proverbs, books, science and technology) translated by people."
  web_collection_ethics: "Some sources, such as TED talks, have terms that restrict commercial use, so the dataset is CC BY-NC 4.0."
  bias_and_representation: "Standard written Yoruba in a Nigerian context; regional dialects and informal speech are under-represented."
  values_and_community_alignment: "Preserves tone marks that many tools strip out. For your project: check whether your outputs keep diacritics correct, since they change meaning."
notes:
  - "Non-commercial use only, because of its TED and JW sources."
featured: false
date_added: "2026-12-04"
---
