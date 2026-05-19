import networkx as nx
import hashlib

def build_attack_graph(assets, domain):
    G = nx.DiGraph()
    G.add_node("attacker", value=1)

    seed = int(hashlib.md5(domain.encode()).hexdigest(), 16) % 100
    domain_factor = seed / 200  # 0.0 – 0.5

    for asset in assets:
        G.add_node(asset["id"], value=asset["value"])

    G.add_edge("attacker", "website", probability=0.7 + domain_factor)

    if "auth" in G.nodes:
        G.add_edge("website", "auth", probability=0.6 + domain_factor)

    if "backend_api" in G.nodes:
        G.add_edge("website", "backend_api", probability=0.65 + domain_factor)
        G.add_edge("auth", "backend_api", probability=0.75 + domain_factor)

    if "admin_panel" in G.nodes:
        G.add_edge("auth", "admin_panel", probability=0.85)

    G.add_edge("backend_api", "database", probability=0.9)
    G.add_edge("admin_panel", "database", probability=0.95)

    return G
