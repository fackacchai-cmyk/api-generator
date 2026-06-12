// Kaam: API key se data fetch karta hai, search bhi support karta hai
async function handleQuery(req, res) {
  const data              = req.dbRecord.data;
  const { search, field } = req.query;

  if (search && field) {
    if (Array.isArray(data)) {
      const results = data.filter(item =>
        String(item[field]).toLowerCase().includes(search.toLowerCase())
      );
      return res.json({ results, total: results.length });
    }
    return res.json({ search, value: data[search] });
  }

  res.json({ data, label: req.dbRecord.label });
}

module.exports = { handleQuery };
