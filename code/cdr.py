def read_member_safely(zf: zipfile.ZipFile, name: str) -> str | None:
    try:
        data = zf.read(name)
    except Exception:
        return None

    ext = Path(name).suffix.lower()
    if ext not in TEXTLIKE_EXTS and "xml" not in name.lower():
        return None

    for enc in DECODINGS:
        try:
            return data.decode(enc, errors="strict")
        except Exception:
            continue
    return data.decode("utf-8", errors="ignore")
