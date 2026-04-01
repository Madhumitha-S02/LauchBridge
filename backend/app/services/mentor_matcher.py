from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# -----------------------
# Load Model
# -----------------------
model = SentenceTransformer("all-MiniLM-L6-v2", local_files_only=True)

# -----------------------
# Domain Definitions (Dynamic)
# -----------------------
DOMAINS = {
    "AI": "artificial intelligence machine learning deep learning neural networks",
    "Agriculture": "farming crops agriculture smart farming agri technology",
    "FinTech": "finance payments banking blockchain fintech",
    "HealthTech": "healthcare medical health hospital AI diagnosis",
    "EdTech": "education learning teaching online courses students",
    "ClimateTech": "climate carbon sustainability environment green tech",
    "CyberSecurity": "security cyber threats hacking network protection",
    "Ecommerce": "online shopping marketplace ecommerce retail platform",
    "HRTech": "recruitment hiring resume HR automation jobs",
    "Logistics": "delivery supply chain transport logistics shipping"
}

domain_names = list(DOMAINS.keys())
domain_texts = list(DOMAINS.values())

# Encode domains ONCE
domain_embeddings = model.encode(domain_texts)

# -----------------------
# Mentor Dataset
# -----------------------
MENTORS = [
    {"name": "Dr. Kumar", "expertise": "AI", "domain": "AI"},
    {"name": "Sarah Lee", "expertise": "Machine Learning", "domain": "AI"},

    {"name": "Anita Rao", "expertise": "Agriculture Technology", "domain": "Agriculture"},
    {"name": "Ravi Sharma", "expertise": "Smart Farming", "domain": "Agriculture"},

    {"name": "Raj Mehta", "expertise": "Digital Payments", "domain": "FinTech"},
    {"name": "Neha Kapoor", "expertise": "Blockchain Finance", "domain": "FinTech"},

    {"name": "Dr. Patel", "expertise": "Healthcare AI", "domain": "HealthTech"},
    {"name": "Maria Gomez", "expertise": "Medical Data Systems", "domain": "HealthTech"},

    {"name": "Arjun Nair", "expertise": "Online Education Platforms", "domain": "EdTech"},
    {"name": "Linda Park", "expertise": "Learning AI Systems", "domain": "EdTech"},

    {"name": "David Green", "expertise": "Climate Analytics", "domain": "ClimateTech"},
    {"name": "Priya Sen", "expertise": "Sustainable Tech", "domain": "ClimateTech"},

    {"name": "Alan Brooks", "expertise": "Network Security", "domain": "CyberSecurity"},
    {"name": "Sneha Iyer", "expertise": "Cyber Threat Detection", "domain": "CyberSecurity"},

    {"name": "Kevin Tan", "expertise": "Marketplace Systems", "domain": "Ecommerce"},
    {"name": "Fatima Noor", "expertise": "Online Retail Platforms", "domain": "Ecommerce"},

    {"name": "Michael Scott", "expertise": "Recruitment Platforms", "domain": "HRTech"},
    {"name": "Aisha Khan", "expertise": "HR Automation", "domain": "HRTech"},

    {"name": "Tom Walker", "expertise": "Supply Chain Optimization", "domain": "Logistics"},
    {"name": "Rahul Verma", "expertise": "Delivery Systems", "domain": "Logistics"},
]

# -----------------------
# Dynamic Domain Detection
# -----------------------
def detect_domain_dynamic(idea):

    idea_embedding = model.encode([idea])

    similarities = cosine_similarity(idea_embedding, domain_embeddings)[0]

    best_index = np.argmax(similarities)

    return domain_names[best_index]


# -----------------------
# (Optional) Multi-domain detection
# -----------------------
def detect_multiple_domains(idea, top_k=2):

    idea_embedding = model.encode([idea])

    similarities = cosine_similarity(idea_embedding, domain_embeddings)[0]

    top_indices = similarities.argsort()[-top_k:][::-1]

    return [(domain_names[i], float(similarities[i])) for i in top_indices]


# -----------------------
# Mentor Matching
# -----------------------
def match_mentors(user_idea):

    # Step 1: detect domain dynamically
    domain = detect_domain_dynamic(user_idea)

    # Step 2: filter mentors
    domain_mentors = [m for m in MENTORS if m["domain"] == domain]

    # Step 3: convert mentors to text
    mentor_texts = [
        f"{m['domain']} mentor with expertise in {m['expertise']}"
        for m in domain_mentors
    ]

    # Step 4: embeddings
    mentor_embeddings = model.encode(mentor_texts)
    idea_embedding = model.encode([user_idea])

    # Step 5: similarity
    similarities = cosine_similarity(idea_embedding, mentor_embeddings)[0]

    # Step 6: results
    results = []
    for i, score in enumerate(similarities):
        results.append({
            "name": domain_mentors[i]["name"],
            "domain": domain_mentors[i]["domain"],
            "expertise": domain_mentors[i]["expertise"],
            "score": float(score)
        })

    # Step 7: sort
    results.sort(key=lambda x: x["score"], reverse=True)

    return results[:3]


