export type Edge = [from: string, to: string, label?: string, style?: "dotted"];
export type Graph = {
  nodes: Record<string, string>;
  edges: Edge[];
  decisions?: string[];
};

type Section = { start: string; lead: Edge[]; branches: Edge[][] };

// Follow each chain once. A shared continuation gets its own numbered section
// so a merge, cycle or cross-link never duplicates the downstream subtree.
export function layoutFlow({ nodes, edges }: Graph) {
  const ids = Object.keys(nodes);
  const incoming = new Map(ids.map(id => [id, 0]));
  const outgoing = new Map(ids.map(id => [id, [] as Edge[]]));
  for (const edge of edges) {
    const [from, to] = edge;
    if (!nodes[from] || !nodes[to]) throw new Error(`Unknown flow endpoint ${from} → ${to}`);
    incoming.set(to, incoming.get(to)! + 1);
    outgoing.get(from)!.push(edge);
  }

  const roots = ids.filter(id => !incoming.get(id));
  const forks = ids.filter(id => outgoing.get(id)!.length > 1);
  if (roots.length <= 1 && !forks.length && edges.every(e => !e[2] && !e[3])) {
    const order: string[] = [];
    let next: string | undefined = roots[0] ?? ids[0];
    while (next && !order.includes(next)) {
      order.push(next);
      next = outgoing.get(next)![0]?.[1];
    }
    if (order.length === ids.length) {
      return { order, loopTo: next ? order.indexOf(next) + 1 : undefined };
    }
  }

  const sections: Section[] = [];
  const seen = new Set<string>();
  const pending = new Set(roots.filter(id => outgoing.get(id)!.length));
  const joins = ids.filter(id => incoming.get(id)! > 1 && outgoing.get(id)!.length);
  const anchors = new Set([...forks, ...joins]);
  function walk(first: Edge) {
    const path = [first];
    let id = first[1];
    while (!seen.has(id) && !anchors.has(id)) {
      seen.add(id);
      const edge = outgoing.get(id)![0];
      if (!edge) break;
      path.push(edge);
      id = edge[1];
    }
    if (!seen.has(id)) pending.add(id);
    return path;
  }

  // Source order breaks ties, including components with no root (closed loops).
  while (seen.size < ids.length) {
    const start = [...pending].find(id => incoming.get(id)! <= 1)
      ?? [...pending][0] ?? ids.find(id => !seen.has(id))!;
    pending.delete(start);
    seen.add(start);
    const lead: Edge[] = [];
    let id = start;
    while (outgoing.get(id)!.length === 1) {
      const edge = outgoing.get(id)![0];
      const to = edge[1];
      if (seen.has(to) || incoming.get(to)! > 1) break;
      lead.push(edge);
      seen.add(to);
      id = to;
    }
    sections.push({ start, lead, branches: outgoing.get(id)!.map(walk) });
  }
  return { sections };
}
