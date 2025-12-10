export function makeTransformers({ users, commentCountMap, activeTransformers }) {
  const list = [];

  if (activeTransformers.includes("highlightLong")) {
    list.push((arr) =>
      arr.map((post) => ({
        ...post,
        __highlight: post.body.length > 200
      }))
    );
  }

  if (activeTransformers.includes("hideByUser")) {
    list.push((arr) => arr.filter((p) => p.userId !== 1));
  }

  if (activeTransformers.includes("sortByComments")) {
    list.push((arr) =>
      arr
        .slice()
        .sort(
          (a, b) =>
            (commentCountMap.get(b.id) || 0) -
            (commentCountMap.get(a.id) || 0)
        )
    );
  }

  if (activeTransformers.includes("groupByUser")) {
    list.push((arr) => {
      const grouped = arr.reduce((acc, p) => {
        (acc[p.userId] = acc[p.userId] || []).push(p);
        return acc;
      }, {});

      const output = [];
      for (const uid of Object.keys(grouped)) {
        const user = users.find((u) => u.id === Number(uid));
        output.push({
          __separator: true,
          userId: uid,
          authorName: user ? user.name : "Unknown User"
        });
        output.push(...grouped[uid]);
      }
      return output;
    });
  }

  return list;
}
