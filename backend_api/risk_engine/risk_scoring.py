def calculate_risk_per_path(graph, attack_paths):
    """
    Calculate risk per attack path
    """
    path_risks = []

    for idx, p in enumerate(attack_paths):
        total = 0
        for node in p["path"][1:]:  # skip attacker
            total += graph.nodes[node]["value"]

        path_risks.append({
            "path_id": f"Path {idx + 1}",
            "risk_score": round(total, 2)
        })

    return path_risks
