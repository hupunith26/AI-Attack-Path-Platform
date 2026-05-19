def generate_recommendations(path):
    recs = []

    if "website" in path:
        recs.append("Secure web layer to prevent initial access")

    if "backend_api" in path:
        recs.append("Harden API authentication and input validation")

    if "database" in path:
        recs.append("Restrict database access and enable encryption")

    recs.append("Apply least-privilege access")
    recs.append("Enable continuous monitoring")

    return recs
