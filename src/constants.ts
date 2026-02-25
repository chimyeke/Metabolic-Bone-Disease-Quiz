import { Type } from "@google/genai";

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: "Architecture",
    text: "In the 'Steel and Concrete' analogy of bone, what does the bone tissue represent?",
    options: ["The Windows", "The Structural Architecture (Steel)", "The Paint", "The Plumbing"],
    correctIndex: 1,
    explanation: "Bone tissue is the structural architecture of the body, akin to the steel structure of concrete, providing the frame that prevents collapse."
  },
  {
    id: 2,
    category: "Cells",
    text: "Which bone cells are known as the 'Builders'?",
    options: ["Osteoclasts", "Osteocytes", "Osteoblasts", "Osteophytes"],
    correctIndex: 2,
    explanation: "Remember 'B for Builder'—Osteoblasts are responsible for building bone tissue."
  },
  {
    id: 3,
    category: "Cells",
    text: "Which bone cells are known as the 'Claws' or 'Consumers'?",
    options: ["Osteoblasts", "Osteoclasts", "Osteocytes", "Chondrocytes"],
    correctIndex: 1,
    explanation: "Remember 'C for Claw/Consume'—Osteoclasts break down and consume bone tissue."
  },
  {
    id: 4,
    category: "Vitamin D",
    text: "Where does the Vitamin D pathway begin in the human body?",
    options: ["The Liver", "The Kidney", "The Skin", "The Gut"],
    correctIndex: 2,
    explanation: "The Vitamin D synthesis pipeline starts in the skin, usually triggered by UV light."
  },
  {
    id: 5,
    category: "Vitamin D",
    text: "In which organ is Vitamin D first 'tagged' (hydroxylated) before activation?",
    options: ["The Liver", "The Kidney", "The Pancreas", "The Spleen"],
    correctIndex: 0,
    explanation: "After the skin, Vitamin D travels to the liver to be tagged (25-hydroxylation)."
  },
  {
    id: 6,
    category: "Vitamin D",
    text: "Which organ is responsible for the final 'Activation' of Vitamin D?",
    options: ["The Liver", "The Skin", "The Kidney", "The Thyroid"],
    correctIndex: 2,
    explanation: "The Kidney performs the final step to create Active Vitamin D (1,25(OH)2D)."
  },
  {
    id: 7,
    category: "Vitamin D",
    text: "What is the scientific name for the fully 'Active' form of Vitamin D?",
    options: ["25(OH)D", "7-Dehydrocholesterol", "1,25(OH)2D", "Ergocalciferol"],
    correctIndex: 2,
    explanation: "1,25(OH)2D is the active hormone that regulates calcium absorption."
  },
  {
    id: 8,
    category: "Hormones",
    text: "Which hormone acts as the 'Safety Inspector', building bone and lowering blood calcium?",
    options: ["PTH", "Calcitonin", "Thyroxine", "Insulin"],
    correctIndex: 1,
    explanation: "Calcitonin 'tones' the bone by building it and lowering the calcium levels in the blood."
  },
  {
    id: 9,
    category: "Hormones",
    text: "Which hormone is the 'Demolition Boss' that breaks down bone to raise blood calcium?",
    options: ["Calcitonin", "Estrogen", "PTH (Parathyroid Hormone)", "Growth Hormone"],
    correctIndex: 2,
    explanation: "PTH is the 'Demolition Boss'—it breaks down bone to release calcium into the bloodstream."
  },
  {
    id: 10,
    category: "Hormones",
    text: "What does PTH do to Vitamin D in the kidneys?",
    options: ["Deactivates it", "Activates it", "Excretes it", "Stores it"],
    correctIndex: 1,
    explanation: "PTH signals the kidneys to activate Vitamin D, which then helps absorb more calcium from the gut."
  },
  {
    id: 11,
    category: "Diseases",
    text: "What is the primary characteristic of Osteoporosis?",
    options: ["Thick bones", "Soft bones", "Porous, empty bones", "Infected bones"],
    correctIndex: 2,
    explanation: "Osteoporosis literally means 'porous bones'—they become thin and empty over time."
  },
  {
    id: 12,
    category: "Diseases",
    text: "Which condition is characterized by 'soft, bendy bones' due to mineral shortage?",
    options: ["Osteoporosis", "Osteomalacia/Rickets", "Paget's Disease", "Osteomyelitis"],
    correctIndex: 1,
    explanation: "Osteomalacia (in adults) and Rickets (in children) involve soft bones that can bend due to lack of Vitamin D or minerals."
  },
  {
    id: 13,
    category: "Diseases",
    text: "What kind of bone is produced in Paget's Disease?",
    options: ["Thin and fragile", "Thick, messy, 'junk' bone", "Perfectly normal bone", "No bone at all"],
    correctIndex: 1,
    explanation: "Paget's involves a remodeling glitch that creates thick but disorganized and weak 'junk' bone."
  },
  {
    id: 14,
    category: "Diseases",
    text: "Renal Osteodystrophy is a bone disease caused by the failure of which organ?",
    options: ["The Heart", "The Liver", "The Kidney", "The Lungs"],
    correctIndex: 2,
    explanation: "Renal refers to the kidney. When kidneys fail, the whole bone-maintenance system collapses."
  },
  {
    id: 15,
    category: "Diseases",
    text: "Why does kidney failure lead to bone destruction in Renal Osteodystrophy?",
    options: ["Too much Vitamin D", "No active Vitamin D leads to PTH panic", "The kidneys eat the bone", "High blood pressure"],
    correctIndex: 1,
    explanation: "No active Vitamin D means low calcium absorption, which causes PTH to go into a 'panic' and destroy bone to get calcium."
  },
  {
    id: 16,
    category: "Toxicology",
    text: "What is the mentioned 'half-life' of lead when it gets trapped in bone?",
    options: ["2 years", "5 years", "10 years", "20 years"],
    correctIndex: 3,
    explanation: "Lead has a 20-year half-life in bone, meaning it stays as a poison for a very long time."
  },
  {
    id: 17,
    category: "Lifestyle",
    text: "Excessive alcohol consumption is specifically linked to which condition in the notes?",
    options: ["Osteomalacia", "Osteopenia", "Rickets", "Paget's"],
    correctIndex: 1,
    explanation: "Alcohol is a lifestyle factor that can lead to osteopenia (low bone density)."
  },
  {
    id: 18,
    category: "Diagnostics",
    text: "If a patient has high blood calcium AND high Active Vitamin D, who is the likely culprit?",
    options: ["Cancer", "PTH (Primary Hyperparathyroidism)", "Vitamin D overdose", "Alcohol"],
    correctIndex: 1,
    explanation: "High Active D points to the 'Real Boss' (PTH) being overactive."
  },
  {
    id: 19,
    category: "Diagnostics",
    text: "If a patient has high blood calcium but LOW Active Vitamin D, what is the likely cause?",
    options: ["Primary Hyperparathyroidism", "Hypercalcemia of Malignancy (Cancer)", "Rickets", "Paget's"],
    correctIndex: 1,
    explanation: "Low Active D suggests an 'Evil Twin' (PTHrP) from a cancer is raising calcium, not the real PTH."
  },
  {
    id: 20,
    category: "Architecture",
    text: "In the 'Concrete' part of the bone analogy, what do the 'Calcium Salts' represent?",
    options: ["The Water", "The Rebar", "The Minerals/Cement", "The Scaffolding"],
    correctIndex: 2,
    explanation: "Calcium salts are the minerals that act like the cement or concrete around the cellular 'steel'."
  },
  {
    id: 21,
    category: "Cells",
    text: "The notes mention 'Osteophytes' in the graduation summary. What are they in this context?",
    options: ["Bone spurs", "The cellular component of bone", "Vitamin D precursors", "Hormones"],
    correctIndex: 1,
    explanation: "In the summary, they are referred to as the 'cells' part of the architecture mix."
  },
  {
    id: 22,
    category: "Hormones",
    text: "What is the primary effect of Calcitonin on blood calcium?",
    options: ["It raises it", "It lowers it", "It has no effect", "It turns it into lead"],
    correctIndex: 1,
    explanation: "Calcitonin lowers blood calcium by putting it back into the 'bone bank'."
  },
  {
    id: 23,
    category: "Vitamin D",
    text: "Which hormone directly stimulates the kidney to activate Vitamin D?",
    options: ["Calcitonin", "PTH", "Estrogen", "Adrenaline"],
    correctIndex: 1,
    explanation: "PTH is the signal that tells the kidney to produce the active form of Vitamin D."
  },
  {
    id: 24,
    category: "Diseases",
    text: "Which disease is described as a 'remodeling glitch' that can be viral in origin?",
    options: ["Osteoporosis", "Rickets", "Paget's Disease", "Renal Osteodystrophy"],
    correctIndex: 2,
    explanation: "Paget's is often described as a remodeling glitch, sometimes linked to viral triggers."
  },
  {
    id: 25,
    category: "Toxicology",
    text: "Besides Lead, which other heavy metal is mentioned as a bone poison?",
    options: ["Gold", "Silver", "Cadmium", "Iron"],
    correctIndex: 2,
    explanation: "Cadmium, along with Lead, is mentioned as a toxic lifestyle/environmental factor for bone."
  },
  {
    id: 26,
    category: "Architecture",
    text: "Why is bone compared to 'Steel' in a building?",
    options: ["Because it's cold", "Because it provides a frame for muscles to pull against", "Because it's gray", "Because it's magnetic"],
    correctIndex: 1,
    explanation: "Bone provides the structural frame that allows for movement and protects organs."
  },
  {
    id: 27,
    category: "Cells",
    text: "If you want to 'Build' bone, you need more...",
    options: ["Osteoclasts", "Osteoblasts", "Osteocytes", "Osteophytes"],
    correctIndex: 1,
    explanation: "Osteoblasts are the builders. More builders = more bone construction."
  },
  {
    id: 28,
    category: "Cells",
    text: "If bone is being destroyed too fast, which cells are likely overactive?",
    options: ["Osteoblasts", "Osteoclasts", "Osteocytes", "Fibroblasts"],
    correctIndex: 1,
    explanation: "Osteoclasts are the 'claws' that consume bone. Overactivity leads to bone loss."
  },
  {
    id: 29,
    category: "Metabolism",
    text: "What does 'Metabolic' bone disease refer to?",
    options: ["The way the bone looks", "The way the body builds and maintains bone", "The speed of the bone", "The color of the bone"],
    correctIndex: 1,
    explanation: "Metabolism is the process of building and maintaining; MBD is when this process goes wrong."
  },
  {
    id: 30,
    category: "Mastery",
    text: "What was the ultimate goal of this tutoring session?",
    options: ["Memorization", "Understanding and Mastery", "Passing time", "Learning about buildings"],
    correctIndex: 1,
    explanation: "As the tutor said: 'The goal is understanding!' and mastering the pathways."
  }
];
