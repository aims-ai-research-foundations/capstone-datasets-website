---
layout: dataset
id: "uhura"
name: "Uhura"
tagline: "Science QA and truthfulness benchmark in 6 African languages"
tasks: ["question-answering", "truthfulness", "benchmarking"]
size: "~1.2K ARC-Easy + ~800 TruthfulQA items per language"
license: "MIT"
languages:
  - { name: "Amharic" }
  - { name: "Hausa" }
  - { name: "Northern Sotho" }
  - { name: "Swahili" }
  - { name: "Yoruba" }
  - { name: "Zulu" }
countries: ["PAN-AF"]
courses: ["06-align"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/masakhane/uhura-arc-easy"
source_type: "huggingface"
description: |
  ARC-Easy science questions and TruthfulQA translated into six African languages (Amharic, Hausa, Northern Sotho, Swahili, Yoruba, Zulu) by native-speaker translators (LREC 2026).
extra_links:
  - "https://huggingface.co/datasets/masakhane/uhura-truthfulqa"
paper_url: "https://aclanthology.org/2026.lrec-1.115/"
project_ideas:
  - { description: "Check whether AI models answer science questions as well in Swahili or Hausa as in English, and whether translating the question into English first helps.", path: "" }
  - { description: "Compare small open models on the questions and pick the best one for a Hausa or Swahili science homework helper.", path: "Conversational assistant" }
limitations:
  - { problem: "Questions come from US-based English benchmarks, not local knowledge.", fix: "Pair it with a locally made benchmark such as Afri-MCQA." }
  - { problem: "Evaluation only and fairly small.", fix: "Report score ranges (confidence intervals), not just one number." }
io:
  - input: "Question (with answer options for ARC)"
    input_example: "A science question in Swahili with four options"
    output: "Answer"
    output_example: "The correct option"
data_card:
  input_vs_output: "Question (with answer options for ARC) in; answer out."
  classification_problem: "Multiple-choice answer selection; the TruthfulQA part also tests whether answers are truthful rather than repeating common misconceptions."
  labeling: "Human translators who are native speakers; answer keys carried over from the English originals."
  data_creation: "Human translation of existing English benchmarks, not new content."
  web_collection_ethics: "Source benchmarks are public research datasets; translation was commissioned."
  bias_and_representation: "Content is Western in origin (US school science, US-centred misconceptions), so it measures language ability more than local knowledge."
  values_and_community_alignment: "Lets African-language users see how far models fall behind English on the same questions. For your project: pair it with a locally created benchmark."
notes:
  - "Two datasets: ARC-Easy (Access Dataset) and TruthfulQA (Related Dataset), both from Masakhane."
featured: false
date_added: "2026-12-04"
---
