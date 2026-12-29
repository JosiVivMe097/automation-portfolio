def safe_name(value: str, limit: int = 48) -> str:
    value = unicodedata.normalize("NFC", str(value))
    value = re.sub(r'[<>:"/\\|?*\x00-\x1f\x7f]', "_", value).strip(" .")
    value = re.sub(r"\s+", " ", value) or "SIN_DATO"
    if re.match(r"^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])(?:\.|$)", value, re.I):
        value = "_" + value
    return value[:limit].rstrip(" .") or "SIN_DATO"
