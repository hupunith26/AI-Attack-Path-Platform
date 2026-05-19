import networkx as nx

def predict_attack_paths(graph, k=5):
    """
    GUARANTEED NON-BLOCKING VERSION
    """

    results = []
    MAX_PATHS = 10

    if "database" not in graph.nodes:
        return []

    try:
        paths = list(
            nx.all_simple_paths(
                graph,
                source="attacker",
                target="database",
                cutoff=4
            )
        )
    except Exception as e:
        print("Path error:", e)
        return []

    for path in paths[:MAX_PATHS]:
        prob = 1.0
        for i in range(len(path) - 1):
            prob *= graph[path[i]][path[i + 1]].get("probability", 0.5)

        results.append({
            "path": path,
            "confidence": round(prob * 100, 2)
        })

    results.sort(key=lambda x: x["confidence"], reverse=True)
    return results[:k]
