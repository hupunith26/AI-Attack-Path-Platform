def analyze_website(url: str):
    """
    SAFE, deterministic analysis
    NO external network calls
    """

    result = {
        "has_login": True,
        "has_forms": True,
        "has_admin": False
    }

    url = url.lower()

    if "admin" in url:
        result["has_admin"] = True

    return result
