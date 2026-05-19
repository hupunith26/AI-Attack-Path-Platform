def generate_assets(analysis):
    assets = [
        {"id": "website", "value": 2},
        {"id": "backend_api", "value": 4},
        {"id": "database", "value": 5},  # 🔥 ALWAYS PRESENT
    ]

    if analysis.get("has_login"):
        assets.append({"id": "auth", "value": 4})

    if analysis.get("has_admin"):
        assets.append({"id": "admin_panel", "value": 5})

    return assets
