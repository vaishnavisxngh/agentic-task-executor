def execute_plan(goal, steps):
    results = []

    for step in steps:
        results.append({
            "step": step,
            "output": f"[MOCK AI OUTPUT]\nGenerated response for goal:\n{goal}\nStep:\n{step}"
        })

    return results