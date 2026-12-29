def decode(b):
    t = b.decode("utf-8-sig")
    require(not re.search(r"[\0-\x08\x0e-\x1f]|-----BEGIN .*PRIVATE KEY", t, re.I))
    return t

def read(p):
    require(supported(p))
    return decode(raw(p))
