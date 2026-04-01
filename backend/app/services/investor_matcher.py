from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

# Load embedding model
model = SentenceTransformer("all-MiniLM-L6-v2", local_files_only=True)

INVESTORS = [
    {"name": "Seed Venture Fund", "focus": "Early Stage Startups", "domain": "General"},
    {"name": "Angel Investor Network", "focus": "Angel Investments", "domain": "General"},
    {"name": "Tech Growth Capital", "focus": "Technology Startups", "domain": "AI"},
    {"name": "Agri Future Ventures", "focus": "Agriculture Technology", "domain": "Agriculture"},
    {"name": "FinTech Capital Partners", "focus": "Financial Technology", "domain": "FinTech"},
    {"name": "Health Innovation Fund", "focus": "Healthcare Startups", "domain": "HealthTech"},
    {"name": "EdTech Global Investors", "focus": "Education Technology", "domain": "EdTech"},
    {"name": "Climate Impact Fund", "focus": "Sustainability & Climate", "domain": "ClimateTech"},
    {"name": "CyberShield Ventures", "focus": "Cybersecurity", "domain": "CyberSecurity"},
    {"name": "Logistics Growth Fund", "focus": "Supply Chain & Logistics", "domain": "Logistics"}
]


def detect_domain(idea):

    idea = idea.lower()

    if "ai" in idea or "machine learning" in idea:
        return "AI"

    if "crop" in idea or "farm" in idea:
        return "Agriculture"

    if "payment" in idea or "bank" in idea:
        return "FinTech"

    if "health" in idea or "medical" in idea:
        return "HealthTech"

    if "education" in idea or "learning" in idea:
        return "EdTech"

    if "climate" in idea or "carbon" in idea:
        return "ClimateTech"

    if "security" in idea:
        return "CyberSecurity"

    if "delivery" in idea or "logistics" in idea:
        return "Logistics"

    return "General"


def match_investors(user_idea):

    domain = detect_domain(user_idea)

    # filter investors
    domain_investors = [
        i for i in INVESTORS if i["domain"] == domain or i["domain"] == "General"
    ]

    investor_texts = [
        f"Investor focused on {i['focus']}"
        for i in domain_investors
    ]

    investor_embeddings = model.encode(investor_texts)

    idea_embedding = model.encode([user_idea])

    similarities = cosine_similarity(idea_embedding, investor_embeddings)[0]

    results = []

    for i, score in enumerate(similarities):
        results.append({
            "name": domain_investors[i]["name"],
            "focus": domain_investors[i]["focus"],
            "score": float(score)
        })

    results.sort(key=lambda x: x["score"], reverse=True)

    return results[:3]