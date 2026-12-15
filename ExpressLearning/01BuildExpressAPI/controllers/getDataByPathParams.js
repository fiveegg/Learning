export const getDataByPathParams = (req, res) => {
  const { feild, term } = req.params
  const allowedFields = ['country', 'continent', 'industry']

  const filteredData = startups.filter(
    startup => startup[feild].toLowerCase() === term.toLowerCase()
  )

  if (!allowedFields.includes(feild)) {
    return res.status(400).json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
  }

  res.json(filteredData)
}
