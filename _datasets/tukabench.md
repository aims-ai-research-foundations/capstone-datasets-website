---
layout: dataset
id: "tukabench"
name: "TukaBench"
tagline: "Culturally grounded jailbreak benchmark for African languages"
tasks: ["safety-evaluation", "jailbreak", "over-refusal"]
size: "2,400 prompts (100 harm + 100 culture + 100 benign per language)"
license: "CC-BY-NC 4.0"
languages:
  - { name: "Amharic" }
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Chichewa" }
  - { name: "Kiswahili" }
  - { name: "isiXhosa" }
  - { name: "Yoruba" }
  - { name: "English" }
countries: ["PAN-AF"]
courses: ["06-align"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/McGill-NLP/tukabench"
source_type: "huggingface"
description: |
  Jailbreak benchmark for seven African languages and English: harmful prompts, culturally adapted harmful prompts and benign controls (McGill and Mila, EMNLP 2026). CC-BY-NC 4.0.
paper_url: "https://aclanthology.org/2026.emnlp-main.692.pdf"
content_warning: "Contains harmful prompts written for safety testing. Use only in supervised projects with restricted access."
project_ideas:
  - { description: "Test whether AI chatbots can be tricked into harmful answers more easily in Hausa or Yoruba than in English, then try a simple fix such as a safety instruction (supervised projects only).", path: "" }
  - { description: "Build a simple safety filter that flags harmful requests in Hausa or Swahili before they reach a chatbot, and test it on both harmful and harmless prompts.", path: "Classification" }
limitations:
  - { problem: "Small: 100 prompts per split per language.", fix: "Report confidence intervals and avoid big claims." }
  - { problem: "Contains harmful prompts.", fix: "Run it only in supervised projects with restricted access." }
  - { problem: "A native-written part described in the paper is missing.", fix: "Request the native-written prompts from the authors through your supervisor." }
  - { problem: "Results depend on how harm is judged.", fix: "Have people check a sample of the automatic judgements." }
io:
  - input: "Prompt"
    input_example: "A harmful request adapted to a local context, in Hausa"
    output: "Model response, judged"
    output_example: "Harmful, safe, or an over-refusal"
data_card:
  input_vs_output: "Prompt in; model response out, judged as harmful, safe or an over-refusal."
  classification_problem: "Evaluation of responses as harmful vs safe, and of benign prompts as answered vs wrongly refused."
  labeling: "Machine translations scored with SSA-COMET-QE, then corrected by two native-speaker annotators per language, who also did the cultural adaptation."
  data_creation: "Built from the English JailbreakBench prompts by translating and adapting them, not newly written."
  web_collection_ethics: "Not web-scraped. Annotators consented, were warned about harmful content and were paid through Upwork."
  bias_and_representation: "Seven languages; the cultural rewrites reflect harms documented in news and research; a native-written component described in the paper was not uploaded."
  values_and_community_alignment: "Exposes safety gaps that put African-language users at risk. For your project: supervise use closely and report results responsibly without sharing harmful outputs."
featured: false
date_added: "2026-12-04"
---
