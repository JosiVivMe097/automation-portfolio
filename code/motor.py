def fp_cells(fp: Dict[str, Any]) -> Set[Tuple[int,int]]:
    return {
        (r,c)
        for r in range(int(fp['start_row']), int(fp['end_row'])+1)
        for c in range(int(fp['start_col']), int(fp['end_col'])+1)
    }


def cell_iou(a: Dict[str, Any], b: Dict[str, Any]) -> float:
    aa, bb = fp_cells(a), fp_cells(b)
    if not aa and not bb: return 1.0
    if not aa or not bb: return 0.0
    return len(aa & bb) / float(len(aa | bb))


def exact_fp(a: Dict[str, Any], b: Dict[str, Any]) -> bool:
    return (
        str(a.get('code')) == str(b.get('code')) and
        int(a.get('start_row')) == int(b.get('start_row')) and
        int(a.get('end_row')) == int(b.get('end_row')) and
        int(a.get('start_col')) == int(b.get('start_col')) and
        int(a.get('end_col')) == int(b.get('end_col'))
    )
